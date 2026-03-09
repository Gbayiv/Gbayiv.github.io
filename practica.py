print("CALCULADORA DEL DIABLO")

print("INGRESE dos numeros")

while True:
    try:
        num1 = float(input("numero 1: "))
        num2 = float(input("numero 2: "))
        break  
    except ValueError:
        print("Entrada no válida intenta de nuevo usando solo números")

print("INGRESE QUE OPERACION QUIERE HACER")

while True:
    try:
        operacion = str(input("suma , resta, multiplicacion, division: ")).lower()
        opciones = ["suma", "resta", "multiplicacion", "division"]
        if operacion in opciones:
            print("Has elegido: ", operacion)
            break  
        else:
            print("opción no válida. Por favor, escribe la operación correctamente.")
    except Exception:
        print("Ocurrió un error intente nuevamente ")

print(operacion)

if operacion == "suma":
     result = num1+num2
     print("su suma es ", result)
     
elif operacion == "resta":
     result = num1-num2
     print("su resta es ", result)
     
elif operacion == "multiplicacion":
     result = num1*num2
     print("su multiplicacion es ", result)
     
elif operacion == "division":
     result = num1/num2
     print("su resta es ", result)

else: 
    print("probablemente escribiste mal  tu opcion al cerrar vuelve a intentar")
