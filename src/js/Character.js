export default class Character {
    constructor(type, attack) {
        this.type = type;
        this._attack = attack;
        this._stoned = false;
        this.distance = 0;
    }

    get attack() {
        if (this.distance > 10) {
            return 0;
        }
        let damage = this._attack * (11 - this.distance) / 10;
        damage = this._stoned ? damage - Math.log2(this.distance) * 5 : damage;
        return damage > 0 ? damage : 0;
    }

    set attack(value) {
        this._attack = value;
    }

    get stoned() {
        return this._stoned;
    }

    set stoned(value) {
        this._stoned = value;
    }

}