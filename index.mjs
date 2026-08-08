
import readline from 'readline';


const holes = new Map();
const members = new Map();
 const userForm = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function askQuestion(question) {
  return new Promise((resolve) => {
    userForm.question(question, (answer) => {
      resolve(answer);
    });
  });
}

async function takeInput() {
 
  const par1 = await askQuestion("Enter the number of par for hole 1: ");
  holes.set(1, parseInt(par1));

  const par2 = await askQuestion("Enter the number of par for hole 2: ");
  holes.set(2, parseInt(par2));

  const par3 = await askQuestion("Enter the number of par for hole 3: ");
  holes.set(3, parseInt(par3));

  const par4 = await askQuestion("Enter the number of par for hole 4: ");
  holes.set(4, parseInt(par4));

  /**now take members data */
  console.log("Now, let's take the members data.");
  const member1 = await askQuestion("Enter the name of member 1: ");
  const handicap1 = await askQuestion("Enter the handicap rating for member 1: ");
  members.set(1, { name: member1, handicap: parseInt(handicap1) });
  const member2 = await askQuestion("Enter the name of member 2: ");
  const handicap2 = await askQuestion("Enter the handicap rating for member 2: ");
  members.set(2, { name: member2, handicap: parseInt(handicap2) });
  const member3 = await askQuestion("Enter the name of member 3: ");
  const handicap3 = await askQuestion("Enter the handicap rating for member 3: ");
  members.set(3, { name: member3, handicap: parseInt(handicap3) });

  
} 




const  identifyPlayersWithLowerHandicap = async () => {
  const specifiedvalue = await askQuestion("Enter a value to compare with the handicap rating: ");

  const filteredMembers = new Map(Array.from(members.entries()).filter(([id, member]) => member.handicap < specifiedvalue));
  console.log("Players with a handicap lower than the specified value:");
  console.table(Object.fromEntries(filteredMembers));
}

const calculateTotalParforTheHoles = (holes) => {
  let totalPar = 0;
  for (const par of holes.values()) {
    totalPar += par;
  }
  console.log(`The total par for the course is: ${totalPar}`);
}

console.log("Welcome to the Golf Score Tracker!");

async function init() {
  await takeInput();
  console.table(Object.fromEntries(holes));
  console.table(Object.fromEntries(members));
  console.log("Calculate the total par for the course....");
  calculateTotalParforTheHoles(holes);
  await identifyPlayersWithLowerHandicap();
}

init();




