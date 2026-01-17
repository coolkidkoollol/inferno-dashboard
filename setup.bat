@echo off
REM INFERNO Dashboard Setup Script for Windows

echo Starting INFERNO Dashboard...

cd backend
call npm install --production
cd ..

echo Setup complete! Starting server...

npm start
