import json


letter_order = "aestlhrocnipdmguwfybvkxqjz"

with open("english_words.txt", "r") as file:
    words = set(file.read().splitlines())

index = 4

wordlists = []

while index <= 26:
    good_words = set()
    for word in words:
        if set(word).issubset(letter_order[:index]):
            good_words.add(word)
    wordlists.append(list(good_words))
    words = words - good_words
    index += 1

print(wordlists)

with open("words_to_lists.json", "w") as file:
    json.dump(wordlists, file)
