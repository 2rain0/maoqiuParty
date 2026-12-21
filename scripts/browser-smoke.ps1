param(
  [string]$GameUrl = "http://127.0.0.1:3000",
  [int]$DebugPort = 9222
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$artifactDir = Join-Path $root "artifacts"
New-Item -ItemType Directory -Force $artifactDir | Out-Null

function Wait-Cdp {
  param(
    [System.Net.WebSockets.ClientWebSocket]$Socket,
    [System.Threading.CancellationToken]$Token,
    [int]$CommandId
  )

  while ($true) {
    $stream = [System.IO.MemoryStream]::new()
    do {
      $buffer = [byte[]]::new(65536)
      $segment = [System.ArraySegment[byte]]::new($buffer)
      $result = $Socket.ReceiveAsync($segment, $Token).GetAwaiter().GetResult()
      if ($result.MessageType -eq [System.Net.WebSockets.WebSocketMessageType]::Close) {
        throw "CDP socket closed before command $CommandId completed"
      }
      $stream.Write($buffer, 0, $result.Count)
    } while (-not $result.EndOfMessage)

    $json = [System.Text.Encoding]::UTF8.GetString($stream.ToArray())
    $message = $json | ConvertFrom-Json
    if ($message.id -eq $CommandId) {
      if ($message.error) {
        throw ($message.error | ConvertTo-Json -Compress)
      }
      return $message.result
    }
  }
}

function Invoke-Cdp {
  param(
    [System.Net.WebSockets.ClientWebSocket]$Socket,
    [System.Threading.CancellationToken]$Token,
    [string]$Method,
    [hashtable]$Params = @{}
  )

  $script:cdpId += 1
  $payload = @{
    id = $script:cdpId
    method = $Method
    params = $Params
  } | ConvertTo-Json -Depth 30 -Compress
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)
  $segment = [System.ArraySegment[byte]]::new($bytes)
  $Socket.SendAsync(
    $segment,
    [System.Net.WebSockets.WebSocketMessageType]::Text,
    $true,
    $Token
  ).GetAwaiter().GetResult()
  return Wait-Cdp -Socket $Socket -Token $Token -CommandId $script:cdpId
}

function Evaluate-Js {
  param(
    [System.Net.WebSockets.ClientWebSocket]$Socket,
    [System.Threading.CancellationToken]$Token,
    [string]$Expression
  )

  $result = Invoke-Cdp -Socket $Socket -Token $Token -Method "Runtime.evaluate" -Params @{
    expression = $Expression
    returnByValue = $true
    awaitPromise = $true
  }
  if ($result.exceptionDetails) {
    throw ($result.exceptionDetails | ConvertTo-Json -Depth 20 -Compress)
  }
  return $result.result.value
}

function Save-Screenshot {
  param(
    [System.Net.WebSockets.ClientWebSocket]$Socket,
    [System.Threading.CancellationToken]$Token,
    [string]$Path
  )

  $result = Invoke-Cdp -Socket $Socket -Token $Token -Method "Page.captureScreenshot" -Params @{
    format = "png"
    fromSurface = $true
  }
  [System.IO.File]::WriteAllBytes($Path, [System.Convert]::FromBase64String($result.data))
}

$targetUrl = [System.Uri]::EscapeDataString($GameUrl)
$target = Invoke-RestMethod -Method Put "http://127.0.0.1:$DebugPort/json/new?$targetUrl"
$socket = [System.Net.WebSockets.ClientWebSocket]::new()
$tokenSource = [System.Threading.CancellationTokenSource]::new()
$script:cdpId = 0

try {
  $socket.ConnectAsync(
    [System.Uri]::new($target.webSocketDebuggerUrl),
    $tokenSource.Token
  ).GetAwaiter().GetResult()

  Invoke-Cdp -Socket $socket -Token $tokenSource.Token -Method "Page.enable" | Out-Null
  Invoke-Cdp -Socket $socket -Token $tokenSource.Token -Method "Runtime.enable" | Out-Null
  Start-Sleep -Milliseconds 900
  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "localStorage.removeItem('fluff-party-dash-users-v2'); localStorage.removeItem('fluff-party-dash-session-v2'); location.reload(); true" | Out-Null
  Start-Sleep -Milliseconds 900

  $initialMode = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug?.getMode()"
  if ($initialMode -ne "login" -and $initialMode -ne "home") {
    throw "Expected login or home mode, received '$initialMode'"
  }
  if ($initialMode -eq "login") {
    Save-Screenshot -Socket $socket -Token $tokenSource.Token -Path (Join-Path $artifactDir "login.png")
    Invoke-Cdp -Socket $socket -Token $tokenSource.Token -Method "Emulation.setDeviceMetricsOverride" -Params @{
      width = 844
      height = 390
      deviceScaleFactor = 1
      mobile = $true
    } | Out-Null
    Start-Sleep -Milliseconds 120
    Save-Screenshot -Socket $socket -Token $tokenSource.Token -Path (Join-Path $artifactDir "login-mobile.png")
    Invoke-Cdp -Socket $socket -Token $tokenSource.Token -Method "Emulation.clearDeviceMetricsOverride" | Out-Null
    Start-Sleep -Milliseconds 100
    Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression @'
(() => {
  document.getElementById('loginAccount').value = '1457978987';
  document.getElementById('loginPassword').value = '523917';
  document.getElementById('authForm').requestSubmit();
  return true;
})()
'@ | Out-Null
    Start-Sleep -Milliseconds 350
  }

  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "localStorage.setItem('fluff-party-dash-online-server','ws://127.0.0.1:3000'); document.getElementById('onlineServerInput').value='ws://127.0.0.1:3000'; true" | Out-Null

  $accountState = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "({ account: window.__fluffPartyDebug.getAccount(), save: window.__fluffPartyDebug.getSave(), mode: window.__fluffPartyDebug.getMode() })"
  $levelCount = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getLevelCount()"
  if ($accountState.mode -ne "home" -or $accountState.save.coins -ne 0 -or $accountState.save.unlocked.Count -ne 4 -or $levelCount -ne 5) {
    throw "Demo account did not unlock all characters with zero coins"
  }

  Save-Screenshot -Socket $socket -Token $tokenSource.Token -Path (Join-Path $artifactDir "home.png")
  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "document.getElementById('wardrobeButton').click(); true" | Out-Null
  Start-Sleep -Milliseconds 220
  Save-Screenshot -Socket $socket -Token $tokenSource.Token -Path (Join-Path $artifactDir "wardrobe.png")
  Invoke-Cdp -Socket $socket -Token $tokenSource.Token -Method "Emulation.setDeviceMetricsOverride" -Params @{
    width = 844
    height = 390
    deviceScaleFactor = 1
    mobile = $true
  } | Out-Null
  Start-Sleep -Milliseconds 120
  Save-Screenshot -Socket $socket -Token $tokenSource.Token -Path (Join-Path $artifactDir "wardrobe-mobile.png")
  Invoke-Cdp -Socket $socket -Token $tokenSource.Token -Method "Emulation.clearDeviceMetricsOverride" | Out-Null
  Start-Sleep -Milliseconds 100
  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "document.querySelector('#wardrobeScreen [data-back=home]').click(); true" | Out-Null
  Start-Sleep -Milliseconds 180

  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "document.getElementById('homeSettingsButton').click(); true" | Out-Null
  Start-Sleep -Milliseconds 250
  $settingsVisible = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getMode() === 'settings' && !document.getElementById('settingsScreen').classList.contains('hidden')"
  Save-Screenshot -Socket $socket -Token $tokenSource.Token -Path (Join-Path $artifactDir "settings.png")
  Invoke-Cdp -Socket $socket -Token $tokenSource.Token -Method "Emulation.setDeviceMetricsOverride" -Params @{
    width = 844
    height = 390
    deviceScaleFactor = 1
    mobile = $true
  } | Out-Null
  Start-Sleep -Milliseconds 120
  Save-Screenshot -Socket $socket -Token $tokenSource.Token -Path (Join-Path $artifactDir "settings-mobile.png")
  Invoke-Cdp -Socket $socket -Token $tokenSource.Token -Method "Emulation.clearDeviceMetricsOverride" | Out-Null
  Start-Sleep -Milliseconds 100

  $settingsResult = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression @'
(() => {
  document.querySelector('[data-quality="low"]').click();
  document.querySelector('[data-fps="90"]').click();
  const qualityClassActive = document.body.classList.contains('quality-low');
  const group = document.querySelector('[data-layout-group="move"]');
  group.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  const adjusted = window.__fluffPartyDebug.getSave();
  document.getElementById('resetLayoutButton').click();
  document.querySelector('[data-quality="high"]').click();
  document.querySelector('[data-fps="60"]').click();
  document.getElementById('settingsDoneButton').click();
  const reset = window.__fluffPartyDebug.getSave();
  return {
    qualityApplied: adjusted.quality === 'low' && qualityClassActive,
    fpsApplied: adjusted.fps === 90,
    layoutAdjusted: adjusted.controls.moveX > 13,
    layoutReset: reset.controls.moveX === 13,
  };
})()
'@

  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "document.getElementById('startButton').click(); true" | Out-Null
  Start-Sleep -Milliseconds 2900
  $startState = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getGame()"
  if ($startState.levelIndex -ne 0 -or $startState.completed) {
    throw "Level did not start correctly"
  }

  $beforeX = [double]$startState.player.x
  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyD'})); true" | Out-Null
  Start-Sleep -Milliseconds 850
  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyD'})); true" | Out-Null
  $afterMove = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getGame()"

  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'})); window.dispatchEvent(new KeyboardEvent('keyup',{code:'Space'})); true" | Out-Null
  Start-Sleep -Milliseconds 130
  $afterJump = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getGame()"

  Save-Screenshot -Socket $socket -Token $tokenSource.Token -Path (Join-Path $artifactDir "level-running.png")

  $rewardForFirstLevel = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getRewardForLevel(0)"
  $rewardTiers = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "[0,10,20,30,40,100].map((index) => window.__fluffPartyDebug.getRewardForLevel(index))"
  $expectedTiers = @(10, 20, 30, 40, 50, 50)
  for ($index = 0; $index -lt $expectedTiers.Count; $index += 1) {
    if ($rewardTiers[$index] -ne $expectedTiers[$index]) {
      throw "Reward tier calculation is incorrect"
    }
  }
  $coinsBeforeClear = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getSave().coins"
  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.teleportPlayer(99999); true" | Out-Null
  Start-Sleep -Milliseconds 220
  $coinsAfterClear = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getSave().coins"
  if ($rewardForFirstLevel -ne 10 -or ($coinsAfterClear - $coinsBeforeClear) -ne 10) {
    throw "First level did not award 10 platinum coins"
  }
  $diamondRuleFirst = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getDiamondRule(0)"
  $diamondRuleLast = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getDiamondRule(29)"
  $fifthLevelDiamonds = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.beginLevel(4, { onlineMode: false }); window.__fluffPartyDebug.getGame().diamonds.length"
  if ($diamondRuleFirst.chance -ne 0.02 -or $diamondRuleLast.chance -gt 0.3 -or $fifthLevelDiamonds -lt 1 -or $fifthLevelDiamonds -gt 2) {
    throw "Diamond generation rules are incorrect: first=$($diamondRuleFirst.chance), last=$($diamondRuleLast.chance), fifthCount=$fifthLevelDiamonds"
  }
  $coinsBeforeDiamond = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getSave().coins"
  $diamondCollected = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.collectFirstDiamond()"
  $coinsAfterDiamond = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "window.__fluffPartyDebug.getSave().coins"
  if (-not $diamondCollected -or ($coinsAfterDiamond - $coinsBeforeDiamond) -ne 25) {
    throw "Diamond did not award 25 platinum coins"
  }

  $onlineTest = @'
(async () => {
  const protocol = location.protocol === "https:" ? "wss:" : "ws:";
  const configured = localStorage.getItem("fluff-party-dash-online-server");
  const endpoint = configured || `${protocol}//${location.host}`;
  const makeClient = () => new Promise((resolve, reject) => {
    const socket = new WebSocket(endpoint);
    const messages = [];
    const waiters = [];
    const dispatch = (message) => {
      const index = waiters.findIndex((waiter) => waiter.type === message.type);
      if (index >= 0) {
        const waiter = waiters.splice(index, 1)[0];
        clearTimeout(waiter.timer);
        waiter.resolve(message);
      } else {
        messages.push(message);
      }
    };
    socket.addEventListener("message", (event) => dispatch(JSON.parse(event.data)));
    socket.addEventListener("error", () => reject(new Error("WebSocket error")));
    socket.addEventListener("open", () => resolve({
      socket,
      send: (payload) => socket.send(JSON.stringify(payload)),
      waitFor: (type, timeout = 2500) => {
        const queued = messages.findIndex((message) => message.type === type);
        if (queued >= 0) return Promise.resolve(messages.splice(queued, 1)[0]);
        return new Promise((waitResolve, waitReject) => {
          const waiter = {
            type,
            resolve: waitResolve,
            timer: setTimeout(() => {
              const index = waiters.indexOf(waiter);
              if (index >= 0) waiters.splice(index, 1);
              waitReject(new Error(`Timed out waiting for ${type}`));
            }, timeout),
          };
          waiters.push(waiter);
        });
      },
    }));
  });

  const clients = await Promise.all([makeClient(), makeClient(), makeClient(), makeClient()]);
  const joinedPromise = clients[0].waitFor("joined");
  clients[0].send({ type: "create", name: "Captain", character: "mochi", level: 0 });
  const joined = await joinedPromise;
  const roomCode = joined.roomCode;

  for (let index = 1; index < 3; index += 1) {
    const wait = clients[index].waitFor("joined");
    clients[index].send({
      type: "join",
      code: roomCode,
      name: `Puffer${index}`,
      character: index === 1 ? "mint" : "nova",
    });
    await wait;
  }

  const fullWait = clients[3].waitFor("error");
  clients[3].send({ type: "join", code: roomCode, name: "Fourth", character: "mochi" });
  const fullError = await fullWait;

  clients.slice(0, 3).forEach((client) => client.send({ type: "ready", ready: true }));
  await new Promise((resolve) => setTimeout(resolve, 180));
  const startWait = clients[0].waitFor("room_start");
  clients[0].send({ type: "start" });
  const start = await startWait;

  const stateWait = clients[0].waitFor("player_state");
  clients[1].send({
    type: "state",
    state: { x: 720, y: 580, vx: 120, vy: 0, facing: 1, hearts: 3, progress: 0.2 },
  });
  const stateEvent = await stateWait;
  clients.forEach((client) => client.socket.close());

  return {
    roomCode,
    playerCount: start.players.length,
    fullError: fullError.code,
    stateReceived: stateEvent.state.x === 720,
  };
})()
'@
  $onlineResult = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression $onlineTest
  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "document.getElementById('logoutButton').click(); true" | Out-Null
  Start-Sleep -Milliseconds 160
  Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression @'
(() => {
  document.getElementById('registerTab').click();
  document.getElementById('loginAccount').value = 'new_player_01';
  document.getElementById('loginPassword').value = 'abcdef123';
  document.getElementById('confirmPassword').value = 'abcdef123';
  document.getElementById('authForm').requestSubmit();
  return true;
})()
'@ | Out-Null
  Start-Sleep -Milliseconds 220
  $newUserState = Evaluate-Js -Socket $socket -Token $tokenSource.Token -Expression "({ account: window.__fluffPartyDebug.getAccount(), save: window.__fluffPartyDebug.getSave() })"
  if ($newUserState.account -ne "new_player_01" -or $newUserState.save.coins -ne 0 -or $newUserState.save.unlocked.Count -ne 1) {
    throw "New user did not start with zero coins and one character"
  }

  $summary = [ordered]@{
    initialMode = $initialMode
    account = $accountState.account
    initialCoins = $accountState.save.coins
    unlockedCharacters = $accountState.save.unlocked.Count
    levelCount = $levelCount
    settingsVisible = $settingsVisible
    settings = $settingsResult
    level = $startState.levelIndex
    movedPixels = [math]::Round($afterMove.player.x - $beforeX, 1)
    jumpedPixels = [math]::Round(580 - $afterJump.player.y, 1)
    health = $afterJump.player.health
    clearReward = $coinsAfterClear - $coinsBeforeClear
    rewardTiers = $rewardTiers
    diamondRuleFirst = $diamondRuleFirst
    fifthLevelDiamonds = $fifthLevelDiamonds
    diamondReward = $coinsAfterDiamond - $coinsBeforeDiamond
    online = $onlineResult
    newUserCoins = $newUserState.save.coins
    newUserCharacters = $newUserState.save.unlocked.Count
    screenshots = @(
      "artifacts/login.png",
      "artifacts/login-mobile.png",
      "artifacts/home.png",
      "artifacts/settings.png",
      "artifacts/settings-mobile.png",
      "artifacts/wardrobe.png",
      "artifacts/wardrobe-mobile.png",
      "artifacts/level-running.png"
    )
  }
  $summary | ConvertTo-Json -Compress
}
finally {
  if ($socket.State -eq [System.Net.WebSockets.WebSocketState]::Open) {
    $socket.CloseAsync(
      [System.Net.WebSockets.WebSocketCloseStatus]::NormalClosure,
      "done",
      [System.Threading.CancellationToken]::None
    ).GetAwaiter().GetResult()
  }
  Invoke-RestMethod "http://127.0.0.1:$DebugPort/json/close/$($target.id)" -ErrorAction SilentlyContinue | Out-Null
}
