@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Portfolio
echo ============================================
echo   Portfolio - запуск сервера
echo   Адрес: http://localhost:3000
echo   Остановка: Ctrl+C
echo ============================================
where node >nul 2>nul
if errorlevel 1 (
  echo [Ошибка] Node.js не найден. Установите Node.js 22 или новее.
  pause
  exit /b 1
)
npm start
pause
