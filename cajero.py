def cajero()
pin_correcto=1234
intentos=3
saldo= 999

continuar = "si"

while continuar = "si"

    while intentos>0:
        pin = input("ingrese su pin de 4 digito: ") 
        if pin == pin_correcto:
            print("acceso correcto")
            break
        else
            intentos-=1
            print("pin incorrecto, intentos restantes:  ", intentos )
    
    if intentos=0
        print("se le acabaron los intentos, bloqueo de seguridad")
        return
    
    