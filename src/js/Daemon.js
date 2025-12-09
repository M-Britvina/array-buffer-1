import Character from "./Character";

export default class Daemon extends Character {
    constructor(attack, distance, stoned) {
        super("Daemon", attack);
        this.distance = distance;
        this._stoned = stoned;
    }
}