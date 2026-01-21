import json

with open('questions.json', encoding='utf-8') as f:
    data = json.load(f)

print(f'总分类数: {len(data)}')
print()
for category, questions in data.items():
    print(f'{category}: {len(questions)}题')
print()
print(f'总题数: {sum(len(v) for v in data.values())}')

