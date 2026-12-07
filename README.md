# Best One Line of Python

[![Bounty](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![Rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/lixiong8703/best-one-line-of-python/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![Reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/lixiong8703/best-one-line-of-python/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

One line of Python that solves the whole FizzBuzz interview problem — no `if`s, no `elif`s, no modulo chains. The trick: `'Fizz' * (i % 3 == 0)` turns a boolean into a 0/1 repeat count, so a single expression does the test, the concatenation, and the fallback (`'' or str(i)` prints the number).

```python
print('\n'.join('Fizz'*(i%3==0)+'Buzz'*(i%5==0)or str(i)for i in range(1,101)))
```

Running it prints 1–100 with Fizz, Buzz, and FizzBuzz in all the right places:

```
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
...
97
98
Fizz
Buzz
```

79 characters, verified to run as written under Python 3.12.3 (exit 0). This repository's `main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

## Run

```sh
node main.ts
```
