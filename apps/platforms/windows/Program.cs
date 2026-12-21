using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace FluffParty
{
    internal static class Program
    {
        [STAThread]
        private static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new MainForm());
        }
    }

    internal sealed class MainForm : Form
    {
        private readonly WebView2 webView;
        private Process serverProcess;
        private bool serverStartedHere;

        public MainForm()
        {
            Text = "毛球派对 - 正在启动...";
            StartPosition = FormStartPosition.CenterScreen;
            WindowState = FormWindowState.Maximized;
            MinimumSize = new Size(960, 540);
            BackColor = Color.FromArgb(255, 248, 238);

            string localIp = GetLocalIpAddress();
            Text = "毛球派对 | 手机联机主机：" + localIp + ":3000";

            if (!IsServerListening())
            {
                StartBundledServer();
            }

            webView = new WebView2
            {
                Dock = DockStyle.Fill,
                DefaultBackgroundColor = Color.FromArgb(255, 248, 238)
            };
            Controls.Add(webView);
            Shown += OnShown;
            FormClosing += OnClosing;
            KeyPreview = true;
            KeyDown += OnKeyDown;
        }

        private async void OnShown(object sender, EventArgs e)
        {
            try
            {
                string dataFolder = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "FluffPartyDash",
                    "WebView2"
                );
                Directory.CreateDirectory(dataFolder);
                CoreWebView2Environment environment =
                    await CoreWebView2Environment.CreateAsync(null, dataFolder);
                await webView.EnsureCoreWebView2Async(environment);

                webView.CoreWebView2.Settings.AreDefaultContextMenusEnabled = false;
                webView.CoreWebView2.Settings.AreDevToolsEnabled = false;
                webView.CoreWebView2.Settings.IsStatusBarEnabled = false;
                webView.CoreWebView2.Settings.IsZoomControlEnabled = false;
                webView.Source = new Uri("http://127.0.0.1:3000/");
            }
            catch (Exception error)
            {
                MessageBox.Show(
                    "无法启动游戏窗口。请确认 Windows 已安装 Microsoft Edge WebView2 Runtime。\n\n" +
                    error.Message,
                    "毛球派对",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                Close();
            }
        }

        private void StartBundledServer()
        {
            string appDirectory = AppDomain.CurrentDomain.BaseDirectory;
            string nodePath = Path.Combine(appDirectory, "node.exe");
            string serverPath = Path.Combine(appDirectory, "server.js");
            if (!File.Exists(nodePath) || !File.Exists(serverPath))
            {
                MessageBox.Show(
                    "安装不完整：缺少内置联机服务文件。请重新解压完整的 Windows 安装包。",
                    "毛球派对",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                Environment.Exit(1);
                return;
            }

            ProcessStartInfo startInfo = new ProcessStartInfo
            {
                FileName = nodePath,
                Arguments = "\"" + serverPath + "\"",
                WorkingDirectory = appDirectory,
                UseShellExecute = false,
                CreateNoWindow = true,
                WindowStyle = ProcessWindowStyle.Hidden
            };
            serverProcess = Process.Start(startInfo);
            serverStartedHere = serverProcess != null;

            for (int attempt = 0; attempt < 40; attempt++)
            {
                if (IsServerListening()) return;
                Thread.Sleep(150);
            }
        }

        private static bool IsServerListening()
        {
            try
            {
                using (TcpClient client = new TcpClient())
                {
                    IAsyncResult result = client.BeginConnect("127.0.0.1", 3000, null, null);
                    if (!result.AsyncWaitHandle.WaitOne(250)) return false;
                    client.EndConnect(result);
                    return true;
                }
            }
            catch
            {
                return false;
            }
        }

        private static string GetLocalIpAddress()
        {
            try
            {
                IPHostEntry host = Dns.GetHostEntry(Dns.GetHostName());
                foreach (IPAddress address in host.AddressList)
                {
                    if (address.AddressFamily == AddressFamily.InterNetwork &&
                        !IPAddress.IsLoopback(address))
                    {
                        return address.ToString();
                    }
                }
            }
            catch
            {
            }
            return "本机IP";
        }

        private void OnKeyDown(object sender, KeyEventArgs e)
        {
            if (e.KeyCode == Keys.F11)
            {
                FormBorderStyle = FormBorderStyle == FormBorderStyle.None
                    ? FormBorderStyle.Sizable
                    : FormBorderStyle.None;
                WindowState = WindowState == FormWindowState.Maximized
                    ? FormWindowState.Normal
                    : FormWindowState.Maximized;
                e.Handled = true;
            }
        }

        private void OnClosing(object sender, FormClosingEventArgs e)
        {
            if (serverStartedHere && serverProcess != null && !serverProcess.HasExited)
            {
                try
                {
                    serverProcess.Kill();
                }
                catch
                {
                }
            }
            webView.Dispose();
        }
    }
}
