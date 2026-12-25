# Delivery Calculator

პროგრამა ითვლის მიტანის საფასურს შეკვეთის ღირებულების, მანძილისა და მომხმარებლის წევრობის მიხედვით.

## მიტანის წესები

- წევრებისთვის მიტანა უფასოა.
- 50 ლარის ან მეტი ღირებულების შეკვეთისთვის მიტანა უფასოა.
- სხვა შემთხვევაში მიტანის საფასურია 3 ლარი + 0.5 ლარი თითოეულ კილომეტრზე.

## Terminal Output

```text
Paid delivery: The delivery fee for your 42 GEL order is 6 GEL.
```

## Test Cases

| Test | orderTotal | distanceKm | isMember | Expected Fee | Actual Fee |
|---|---:|---:|---|---:|---:|
| 1. Member | 25 | 10 | true | 0 GEL | 0 GEL |
| 2. Large order | 75 | 8 | false | 0 GEL | 0 GEL |
| 3. Small order, long distance | 30 | 20 | false | 13 GEL | 13 GEL |

### Test 1

```text
Free delivery: The delivery fee for your 25 GEL order is 0 GEL.
```

### Test 2

```text
Free delivery: The delivery fee for your 75 GEL order is 0 GEL.
```

### Test 3

```text
Paid delivery: The delivery fee for your 30 GEL order is 13 GEL.
```

## შეცდომა და გამოსწორება

**შეცდომის ტიპი:** TypeError (Assignment to constant variable).

deliveryFee დროებით const-ით გამოვაცხადე. როდესაც მიტანა უფასო იყო, პროგრამა მნიშვნელობის განულებას ცდილობდა, რაც const-ის გამოყენებისას შეუძლებელია.

შეცდომა გამოვასწორე const-ის let-ით ჩანაცვლებით.
