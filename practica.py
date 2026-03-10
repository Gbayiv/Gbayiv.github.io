print("--- CALCULADORA DEL DIABLO ---")

continuar = "si"

while continuar == "si":
    
    while True:
        try:
            num1 = float(input("\nNúmero 1: "))
            num2 = float(input("Número 2: "))
            break  
        except ValueError:
            print("Entrada no válida. Usa solo números.")

    
    while True:
        operacion = input("Operación (suma, resta, multiplicacion, division): ").lower()
        opciones = ["suma", "resta", "multiplicacion", "division"]
        if operacion in opciones:
            break  
        else:
            print("Opción no válida.")

   
    if operacion == "suma":
        result = num1 + num2
        print("La suma es:", result)
        
    elif operacion == "resta":
        result = num1 - num2
        print("La resta es:", result)
        
    elif operacion == "multiplicacion":
        result = num1 * num2
        print("La multiplicación es:", result)
        
    elif operacion == "division":
        while num2 == 0:
            print("No se puede dividir por cero.")
            num2 = float(input("Ingresa un nuevo Número 2: "))
        
        result = num1 / num2
        print("La división es:", result)

    
    continuar = input("\n¿Desea realizar otra operación? [si/no]: ").lower()

print("\n¡Gracias por usar la calculadora! Adiós.")