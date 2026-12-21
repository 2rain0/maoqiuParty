using System;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Windows.Forms;

namespace FluffPartyInstaller
{
    internal static class Installer
    {
        [STAThread]
        private static void Main()
        {
            try
            {
                string installDir = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "Programs",
                    "FluffParty"
                );
                Directory.CreateDirectory(installDir);

                string tempZip = Path.Combine(Path.GetTempPath(), "FluffParty-" + Guid.NewGuid() + ".zip");
                using (Stream payload = Assembly.GetExecutingAssembly()
                    .GetManifestResourceStream("FluffParty.Payload.zip"))
                {
                    if (payload == null) throw new InvalidOperationException("安装包内容缺失");
                    using (FileStream output = File.Create(tempZip))
                    {
                        payload.CopyTo(output);
                    }
                }

                foreach (string processName in new[] { "FluffParty", "node" })
                {
                    foreach (Process process in Process.GetProcessesByName(processName))
                    {
                        try
                        {
                            if (process.MainModule != null &&
                                process.MainModule.FileName.StartsWith(installDir, StringComparison.OrdinalIgnoreCase))
                            {
                                process.Kill();
                            }
                        }
                        catch
                        {
                        }
                    }
                }

                using (ZipArchive archive = ZipFile.OpenRead(tempZip))
                {
                    foreach (ZipArchiveEntry entry in archive.Entries)
                    {
                        string target = Path.GetFullPath(Path.Combine(installDir, entry.FullName));
                        if (!target.StartsWith(installDir, StringComparison.OrdinalIgnoreCase))
                        {
                            throw new InvalidOperationException("安装包路径无效");
                        }
                        if (String.IsNullOrEmpty(entry.Name))
                        {
                            Directory.CreateDirectory(target);
                            continue;
                        }
                        Directory.CreateDirectory(Path.GetDirectoryName(target));
                        entry.ExtractToFile(target, true);
                    }
                }
                File.Delete(tempZip);

                string exePath = Path.Combine(installDir, "FluffParty.exe");
                string desktop = Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
                string startMenu = Environment.GetFolderPath(Environment.SpecialFolder.Programs);
                CreateShortcut(Path.Combine(desktop, "毛球派对.lnk"), exePath, installDir);
                CreateShortcut(Path.Combine(startMenu, "毛球派对.lnk"), exePath, installDir);

                Process.Start(new ProcessStartInfo
                {
                    FileName = exePath,
                    WorkingDirectory = installDir,
                    UseShellExecute = true
                });

                MessageBox.Show(
                    "毛球派对安装完成。\n\n手机与电脑联机时，请在 Windows 程序标题栏查看主机地址。",
                    "毛球派对",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
            }
            catch (Exception error)
            {
                MessageBox.Show(
                    "安装失败：" + error.Message,
                    "毛球派对",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
            }
        }

        private static void CreateShortcut(string shortcutPath, string targetPath, string workingDirectory)
        {
            Type shellType = Type.GetTypeFromProgID("WScript.Shell");
            object shell = Activator.CreateInstance(shellType);
            object shortcut = shellType.InvokeMember(
                "CreateShortcut",
                BindingFlags.InvokeMethod,
                null,
                shell,
                new object[] { shortcutPath }
            );
            Type shortcutType = shortcut.GetType();
            shortcutType.InvokeMember("TargetPath", BindingFlags.SetProperty, null, shortcut, new object[] { targetPath });
            shortcutType.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, shortcut, new object[] { workingDirectory });
            shortcutType.InvokeMember("IconLocation", BindingFlags.SetProperty, null, shortcut, new object[] { targetPath + ",0" });
            shortcutType.InvokeMember("Save", BindingFlags.InvokeMethod, null, shortcut, null);
        }
    }
}
