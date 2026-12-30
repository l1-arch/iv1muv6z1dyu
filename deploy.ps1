# Windows PowerShell 版：scp 上传（不需要 rsync）
# 用法：.\deploy.ps1 -Server root@1.2.3.4 -RemoteDir /var/www/luck-sign
param(
  [string]$Server = "root@your-server",
  [string]$RemoteDir = "/var/www/luck-sign"
)
$ErrorActionPreference = "Stop"
$local = Join-Path (Split-Path $PSScriptRoot -Parent) "publish-2027"
if (-not (Test-Path $local)) { throw "找不到 $local，请先运行 build_single.py 和 mkpub.py" }
Write-Host "上传 $local -> $Server : $RemoteDir"
scp -r "$local/*" "$Server`:$RemoteDir/"
ssh $Server "ls -1 '$RemoteDir' | head -20"
Write-Host "完成。"
