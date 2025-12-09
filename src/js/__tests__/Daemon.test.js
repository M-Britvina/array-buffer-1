import Daemon from "../Daemon";

test.each(
    [
        [new Daemon(100, 2, true), 85],
        [new Daemon(100, 2, false), 90],
        [new Daemon(100, 11, true), 0],
        [new Daemon(100, 11, false), 0],
        [new Daemon(100, 10, true), 0],
        [new Daemon(100, 10, false), 10],

    ]
)('testing attack', (daemon, expected) => {
    expect(daemon.attack).toBe(expected);
});

test('testing attack setter', () => {
    const daemon = new Daemon(100, 2, false);
    expect(daemon._attack).toBe(100);
    daemon.attack = 20;
    expect(daemon._attack).toBe(20);
});

test('testing stoned setter', () => {
    const daemon = new Daemon(100, 2, false);
    expect(daemon.stoned).toBe(false);
    daemon.stoned = true;
    expect(daemon.stoned).toBe(true);
});