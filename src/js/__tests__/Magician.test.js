import Magician from "../Magician";

test.each(
    [
        [new Magician(100, 2, true), 85],
        [new Magician(100, 2, false), 90],
        [new Magician(100, 11, true), 0],
        [new Magician(100, 11, false), 0],
        [new Magician(100, 10, true), 0],
        [new Magician(100, 10, false), 10],

    ]
)('testing attack', (Magician, expected) => {
    expect(Magician.attack).toBe(expected);
});

test('testing attack setter', () => {
    const magician = new Magician(100, 2, false);
    expect(magician._attack).toBe(100);
    magician.attack = 20;
    expect(magician._attack).toBe(20);
});

test('testing stoned setter', () => {
    const magician = new Magician(100, 2, false);
    expect(magician._stoned).toBe(false);
    magician.stoned = true;
    expect(magician._stoned).toBe(true);
});