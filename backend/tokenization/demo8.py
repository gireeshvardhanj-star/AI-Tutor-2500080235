#BPE tokenization using Pretrained  GPT-2 tokenizer
from transformers import AutoTokenizer
from collections import Counter

tokenizer = AutoTokenizer.from_pretrained("gpt2")
text = input("Enter a sentence:") or "I Love learning Python"
tokens = tokenizer.tokenize(text)
tokens_ids = tokenizer.convert_tokens_to_ids(tokens)

print("Original Sentence:",text)
print("BPE Tokens:",tokens)
print("Token IDs:",tokens_ids)
print("Length of Tokens:",len(tokens))