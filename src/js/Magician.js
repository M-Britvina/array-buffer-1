import Character from "./Character";

export default class Magician extends Character {
    constructor(attack, distance, stoned) {
        super("Magician", attack);
        this.distance = distance;
        this._stoned = stoned;
    }
}