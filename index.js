// console.log('benvenuto');
let contacts = document.querySelector('#contacts');
let show = document.querySelector('#show');
let add = document.querySelector('#add');
let remove = document.querySelector('#remove');
let edit = document.querySelector('#edit')
let nameInput = document.querySelector('#name');
let number = document.querySelector('#number');
let check = false;
const rubrica = {
    contatti : [
        {
            nome : 'Luca',
            telefono : '3475211474'
        },
        {
            nome : 'Mario',
            telefono : '3472136742'
        },
        {
            nome : 'Marco',
            telefono : '3474771234'
        },
    ],
    mostra : function() {
        contacts.innerHTML = '';
        this.contatti.forEach((contatto)=> {
            let div = document.createElement('div');
            div.classList.add('card-custom');
            div.innerHTML = `<p class="lead">${contatto.nome}</p> <p>${contatto.telefono}</p> <i class="bi bi-trash-fill icon"></i>`;
            contacts.appendChild(div);
        });
        let icons = document.querySelectorAll('.icon');
        // console.log(icons);
        icons.forEach((icona, i)=> {
            icona.addEventListener('click', ()=> {
            console.log(`Ti diamo il benvenuto nel sito in cui abbiamo molti contatti con delle icone che hanno l'indice ${i}`);
            this.contatti.splice(i, 1);
            this.mostra();
            })
        })

    },
    aggiungi : function(name, number) {
        if(name && number) {
            this.contatti.push({
                nome : name,
                telefono: number
            });
            this.mostra();
            if(check == false) {
                // rubrica.mostra();
                check = true;
                show.innerHTML = 'Nascondi i tuoi Contatti';
            }       
        }
        else {
            alert('Devi inserire sia il nome che il numero di telefono');
        }
    },
    rimuovi : function(removedName) {
        let names = this.contatti.map((contatto)=> contatto.nome);
        let index = names.indexOf(removedName);
        if(index >= 0) {
            this.contatti.splice(index, 1);
            // console.log(names);
            rubrica.mostra();
            if(check == false) {
                // rubrica.mostra();
                check = true;
                show.innerHTML = 'Nascondi i tuoi Contatti';
            } 
        }
    },
    modifica : function(name, number) {
        this.contatti.forEach(contatto => {
            if(contatto.nome == name) {
                contatto.telefono = number;
            }
        })
    }
};
// rubrica.mostra();
show.addEventListener('click', ()=> {
    if(check == false) {
        rubrica.mostra();
        check = true;
        show.innerHTML = 'Nascondi i tuoi Contatti';
    }
    else {
        contacts.innerHTML = '';
        check = false;
        show.innerHTML = 'Mostra i tuoi contatti';
    }
});
add.addEventListener('click', ()=> {
    rubrica.aggiungi(nameInput.value, number.value);
    nameInput.value = '';
    number.value = '';
    // rubrica.mostra();
    // if(check == false) {
    //     check = true;
    //     show.innerHTML = 'Nascondi i tuoi Contatti';
    // }
    // else {
    //     contacts.innerHTML = '';
    //     check = false;
    //     show.innerHTML = 'Mostra i tuoi contatti';
    // }
});
// console.log(rubrica.contatti);

// rubrica.rimuovi('Luca');
// rubrica.rimuovi('Mario');
remove.addEventListener('click', ()=> {
    rubrica.rimuovi(nameInput.value);
})
edit.addEventListener('click', ()=> {
    if(nameInput != '') {
        rubrica.modifica(nameInput.value, number.value);
        nameInput = '';
        number.value = '';
    }
})

