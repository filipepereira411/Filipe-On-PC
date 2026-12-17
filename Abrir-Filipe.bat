@echo off
setlocal
set "DIR=%~dp0"
set "FILE=%DIR%index.html"
where msedge >nul 2>nul (
  start "" msedge --app="file:///%FILE:\=/%" --window-size=540,760
  goto :eof
)
where chrome >nul 2>nul (
  start "" chrome --app="file:///%FILE:\=/%" --window-size=540,760
  goto :eof
)
start "" "%FILE%"
