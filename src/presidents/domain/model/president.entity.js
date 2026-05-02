

export class President {
constructor({
    ordinal = null, name = "", yearsInOffice = "", vicePresidents = [], photo = ""
            }) {
    this.ordinal = ordinal;
    this.name = name;
    this.yearsInOffice = yearsInOffice;
    this.photo = photo;
    this.vicePresidents = vicePresidents;
}
}