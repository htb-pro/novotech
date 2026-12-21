import qrcode 
from qrcode import QRCode
import os,io


def generateQrCode():
    url = "https://novotech.easyevent-rdc.com/"
    filename = "easyevent.png"
    folder_dir = "static/Pictures"
    file_path = os.path.join(folder_dir,filename)
    QR = QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size= 4,
        border = 2
    )
    QR.add_data(url)
    img = QR.make_image(fill_color="black", back_color = "white")
    img.save(file_path)

generateQrCode()