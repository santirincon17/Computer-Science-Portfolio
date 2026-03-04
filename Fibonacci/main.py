import re

def print_first_n_fibonacci(n):
    """
    Imprime los primeros n números de la secuencia de Fibonacci.
    """
    if n <= 0:
        print("Na bro flasheaste confianza")
        return

    sequence = []
    a, b = 0, 1
    for _ in range(n):
        sequence.append(str(a))
        a, b = b, a + b
    
    print(f"Dale bro, aquí tienes los primeros {n} números:")
    print(", ".join(sequence))

def find_fibonacci_positions(target):
    """
    Busca las posiciones de un número en la secuencia de Fibonacci.
    """
    if target < 0:
        return []
    
    positions = []
    a, b = 0, 1
    index = 1
    
    # La secuencia típica: 0 (pos 1), 1 (pos 2), 1 (pos 3), 2 (pos 4)...
    while a <= target:
        if a == target:
            positions.append(index)
        a, b = b, a + b
        index += 1
        
        # Seguridad para evitar loops infinitos si algo sale mal (aunque con target fijo no debería)
        if index > 1000: # Límite razonable para un "bro"
            break
            
    return positions

def extract_number(text):
    """
    Intenta extraer un número de una frase casual.
    """
    nums = re.findall(r'\d+', text)
    return int(nums[0]) if nums else None

def main():
    print("--- El Fibonacci del Bro (Mejorado) ---")
    
    # Primera parte: Generar secuencia
    respuesta_1 = input("Ey bro, cuantos numeros del Fibonacci quieres? ")
    n = extract_number(respuesta_1)
    
    if n is not None:
        print_first_n_fibonacci(n)
    else:
        print("Uff bro, no entendí cuántos quieres. Saltemos esa parte.")

    print("\n--- El Desafío del Bro ---")
    
    # Segunda parte: Buscar número
    respuesta_2 = input("Brother, dame un numero y verifico si está en esta cosa del Fibonacci: ")
    target = extract_number(respuesta_2)
    
    if target is not None:
        poses = find_fibonacci_positions(target)
        if poses:
            pos_str = " y ".join(map(str, poses))
            print(f"Re piola bro ya lo encontre, mira tu numero {target} está en la posicion {pos_str}")
        else:
            print(f"No bro eso no lo encontré, mas perdido que la mamá del chavo del 8 JAJAJJA")
    else:
        print("Bro, no me diste un número para buscar. Así no se puede.")

if __name__ == "__main__":
    main()
