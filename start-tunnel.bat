@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Portfolio - публичная ссылка
echo ============================================
echo   Portfolio - временная публичная ссылка
echo ============================================
echo.
echo Проверяю, запущен ли сервер (http://localhost:3000)...
curl -s -o NUL http://localhost:3000/ >nul 2>nul
if errorlevel 1 (
  echo Сервер не запущен. Запускаю его в отдельном окне...
  start "Portfolio server" cmd /c start.bat
  timeout /t 4 /nobreak >nul
)
echo.
echo Запускаю туннель Cloudflare...
echo Ваша публичная ссылка появится ниже (https://...trycloudflare.com):
echo Остановка туннеля: Ctrl+C (сайт останется доступен локально).
echo ============================================
echo.
cloudflared.exe tunnel --url http://localhost:3000 --no-autoupdate
pause
