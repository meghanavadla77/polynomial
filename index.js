const input = {
  "keys": { "n": 4, "k": 3 },
  "1": { "base": "10", "value": "4" },
  "2": { "base": "2", "value": "111" },
  "3": { "base": "10", "value": "12" },
  "6": { "base": "4", "value": "213" }
};

// Step 1: Extract k
const k = input.keys.k;

// Step 2: Convert all roots to base 10 using BigInt
let roots = [];
for (let key in input) {
  if (key === "keys") continue;
  const base = parseInt(input[key].base);
  const value = input[key].value;
  try {
    const root = BigInt(parseInt(value, base));
    roots.push(root);
  } catch (e) {
    console.error(`Error parsing key ${key}:`, e.message);
  }
}

// Step 3: Sort and select first k roots
roots.sort((a, b) => (a < b ? -1 : 1));
const selectedRoots = roots.slice(0, k);
console.log("Selected roots (base 10):", selectedRoots.map(r => r.toString()));

// Step 4: Compute constant term (product of negated roots)
let constantTerm = 1n;
for (let root of selectedRoots) {
  constantTerm *= -root;
}

console.log("\n✅ Constant Term of Polynomial:");
console.log(constantTerm.toString());