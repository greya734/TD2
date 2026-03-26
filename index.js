async function getdata() {
    const url = 'Player.json';

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Erreur de chargement du JSON : ' + response.status);
        }

        const data = await response.json();

        data.player.forEach((p, index) => {
            const player = new Player(p.name, p.firstname, p.birthdate, p.biography, p.image);
            document.getElementById('cards-container').appendChild(player.add(index + 1));
        });

    } catch (error) {
        console.error('Erreur lors du chargement du JSON :', error);
    }
}


class Person {
    constructor(name, firstname) {
        this.name = name;
        this.firstname = firstname;
    }
    sayMyName() {
        console.log('my name is: ' + this.firstname + ' ' + this.name);
    }
}

class Player extends Person {

    constructor(name, firstname, birthDate, biography, image) {
        super(name, firstname);
        this.birthDate = birthDate;
        this.biography = biography;
        this.image = image || null;
    }

    #buildFront(index) {
        const imageHTML = this.image
            ? `<img src="${this.image}" alt="${this.firstname} ${this.name}">`
            : `<div class="img-placeholder">${this.firstname[0]}${this.name[0]}</div>`;

        return `
            <div class="flip-card-front">
                <div class="card-image-wrapper">
                    ${imageHTML}
                    <span class="card-number">#${String(index).padStart(2, '0')}</span>
                    <div class="card-info">
                        <div class="card-firstname">${this.firstname}</div>
                        <div class="card-name">${this.name}</div>
                    </div>
                </div>
                <div class="card-footer">
                    <span class="dot"></span>
                    <span class="card-birthdate">Né le ${this.birthDate}</span>
                </div>
            </div>
        `;
    }

    #buildBack() {
        return `
            <div class="flip-card-back">
                <div class="back-header">
                    <div class="back-tag">Biographie</div>
                    <div class="back-name">${this.firstname} ${this.name}</div>
                </div>
                <div class="back-bio">
                    <p>${this.biography}</p>
                </div>
                <div class="back-footer">
                    <div class="back-line"></div>
                    <span class="back-icon">⚽</span>
                    <div class="back-line"></div>
                </div>
            </div>
        `;
    }

    add(index) {
        const card = document.createElement('div');
        card.classList.add('flip-card');

        const inner = document.createElement('div');
        inner.classList.add('flip-card-inner');

        inner.innerHTML = this.#buildFront(index) + this.#buildBack();
        card.appendChild(inner);

        return card;
    }
}

getdata();