
const skills: string[] = ['bash','Counter','Healing']; //definir un arreglo de strings

interface character { //asignar una estructura a un objeto
  name: string;
  hp: number;
  skills: string[];
}

const strider:character= { //definir el objeto con la estructura del interface
  name: 'Strider',
  hp: 100,
  skills: ['Counter','Healing']

};
