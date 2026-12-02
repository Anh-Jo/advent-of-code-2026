import { isConstructorDeclaration } from "typescript";

const path = ["r", "o", "y", "g", "b", "v"];
const travel = `ggyogrvoogvorryrvgogovvggrggogoogoyvgggyggyyvoorggogovgggoovyrgvgrgvygvggyggogrorrogovvovoyvgoogvogygovygovovrvgyvooyooggvrgvogvroovgoggooygygrogooyvooygygogyyoyoorgvvvggorygoogggogovvyroggoggoggyggogrggyvggvvggoorggogvggorvrgvvoogoyrggyyyyyorrrvvvogygyvrvgovrgygyvgoovorgoyggvoygyrgggggyggogvoyggrgyggvogooorgvyogyoorgygggovgrvyooygoyorogggygyroororroygroyroygoryyogooggyygggyovgggoygyvrovvgrvgovoooorgggyvogvvvorvooggovoyyovyvgovvggovgvooooogorogogooygyovyvorgvoooooyoygvyyggggyogrvoyogogvgyrrvggygggyvgvggyggvggyyorrrgogogogvyyvvogyvoygyvyvvoyrrgvgvgggrgoyyoyygooggorooyrgorvooyrrygoogyroogggrorgggygogyoovgyrgyovgrvgovogryyvgygvgyvoggyrygyrgvooyoygvyrorvyoogrooyvyogogyyoggvgoorovovrgggoggvgyrggoygyggyrrgygvyoyooygrgvvgovgygoogvyrrgoovgvgryoggoggrogoyyrrvggogogoogrorovoooooyoyooooogrvgororyvoggrovrooogyvggrgorgygryvogvgogvooovoovggrggvgyvgyvyogoyovgvgogorvgvyovyryyggyggvgrovrvgvrgroyyrvrgyggygoygyvggrygoygogoggyvroygvgooryrgyyygyroygyovgo`;
const travelSplit = travel.split("");

const list = new Array(travelSplit.length).fill(path).flat();

function calc(path: string[], ref: string[]) {
  let pointer = 0;
  return path.reduce((all, letter) => {
    const idx = ref.slice(pointer).indexOf(letter) + 1;
    all += idx;
    pointer += idx;

    return all;
  }, -1);
}

const result = calc(travelSplit, list);

console.log(result);

// Part 2

const travelSplitSorted = travelSplit.reduce<Record<string, number>>(
  (a, letter) => {
    if (!a[letter]) {
      a[letter] = 0;
    }
    a[letter] += 1;
    return a;
  },
  {},
);

function fill(letter: string) {
  return new Array(travelSplitSorted[letter]).fill(letter);
}

const newDefinition = [
  fill("r"),
  fill("v"),
  fill("b"),
  fill("g"),
  fill("y"),
  fill("o"),
].flat();

console.log(calc(newDefinition, list));
