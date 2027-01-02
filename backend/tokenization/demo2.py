text = input("Enter a sentence: ") or "I love programming in Python!"

print ("Length=", len(text))
print("Characters in the give text:")

for ch in text:
    print(ch,end=",")
    print(ch)