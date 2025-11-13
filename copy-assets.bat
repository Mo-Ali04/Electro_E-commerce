@echo off
echo Copying assets from original project...

REM Create assets directory if it doesn't exist
if not exist "src\assets" mkdir "src\assets"

REM Copy main images
copy "..\img\*.png" "src\assets\"

REM Copy product item images
copy "..\img\More Products\product-item*.jpg" "src\assets\"

echo Assets copied successfully!
echo.
echo Note: Make sure to verify all images are copied correctly.
echo You may need to create or find a suitable newsletter background image.

pause
