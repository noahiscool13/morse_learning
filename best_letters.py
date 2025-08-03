# from tqdm import tqdm
# from itertools import combinations
# from multiprocessing import Pool, cpu_count
# import math

# num_letters = 1

# def process_letter_combinations(args):
#     """Process a chunk of letter combinations and return the best result."""
#     letter_chunk, using_3_letters = args
    
#     best_letters = ""
#     best_wc = 0
    
#     for letter_set in letter_chunk:
#         valid_words = [word for word in using_3_letters if set(word).issubset(letter_set)]
#         if len(valid_words) > best_wc:
#             best_wc = len(valid_words)
#             best_letters = "".join(letter_set)
    
#     return best_letters, best_wc

# def chunk_combinations(combinations_iter, chunk_size):
#     """Split combinations into chunks for parallel processing."""
#     chunk = []
#     for combo in combinations_iter:
#         chunk.append(combo)
#         if len(chunk) >= chunk_size:
#             yield chunk
#             chunk = []
#     if chunk:
#         yield chunk

# if __name__ == "__main__":
#     with open("english_words.txt", "r") as file:
#         words = file.read().splitlines()

#     using_3_letters = set()

#     for word in words:
#         if len(set(word)) <= num_letters:
#             using_3_letters.add(word)

#     print(f"Number of words using {num_letters} or fewer letters: {len(using_3_letters)}")

#     # Calculate total combinations for progress tracking
#     from math import comb
#     total_combinations = comb(26, num_letters)
#     print(f"Total combinations to check: {total_combinations:,}")

#     # Use all available CPU cores
#     num_processes = cpu_count()
#     print(f"Using {num_processes} processes")

#     # Calculate chunk size - aim for about 4x more chunks than processes
#     chunk_size = max(1000, total_combinations // (num_processes * 4))
    
#     # Generate all combinations and split into chunks
#     letter_sets = combinations("abcdefghijklmnopqrstuvwxyz", num_letters)
#     chunks = list(chunk_combinations(letter_sets, chunk_size))
    
#     print(f"Processing {len(chunks)} chunks with chunk size ~{chunk_size}")

#     # Prepare arguments for multiprocessing
#     process_args = [(chunk, using_3_letters) for chunk in chunks]

#     best_letters = "abcdefghijk"
#     best_wc = 0

#     # Process chunks in parallel
#     with Pool(processes=num_processes) as pool:
#         results = list(tqdm(
#             pool.imap(process_letter_combinations, process_args),
#             total=len(chunks),
#             desc="Processing chunks"
#         ))

#     # Find the overall best result
#     for letters, wc in results:
#         if wc > best_wc:
#             best_wc = wc
#             best_letters = letters

#     print(f"Best letters: {best_letters}, Word count: {best_wc}")

with open("english_words.txt", "r") as file:
    text = file.read()

from collections import Counter

counter = Counter(text)

print(counter)