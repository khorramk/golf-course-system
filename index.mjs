import readline from "readline";

const holes = new Map();
const members = new Map();
const userForm = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function askQuestion(question) {
  return new Promise((resolve) => {
    userForm.question(question, (answer) => {
      resolve(answer);
    });
  });
}

const inputForHole = async (holeNumber) => {
  while (true) {
    

    const parexist = holes.get(holeNumber);


    if (parexist === undefined) {
      const par = await askQuestion(
      `Enter the number of par for hole ${holeNumber}: `,
    );

     if (!isNaN(par)) {
      holes.set(holeNumber, parseInt(par));
    }
    }

    const distance = await askQuestion(
      `Enter the distance of yards for hole ${holeNumber} in number please: `,
    );

   

    if (!isNaN(distance)) {
      holes.set(holeNumber, parseInt(distance), {distance: distance});
      return; // Exit the loop if valid input is received
    }

    console.log("Invalid input. Please enter a valid number.");
  }
};



const inputForMemberName = async (memberNumber) => {
  while (true) {
    const name = await askQuestion(
      `Enter the name of member ${memberNumber}: `,
    );
    if (name.trim() && Array.from(name).every((char) => /[a-zA-Z\s]/.test(char))) {
      return name;
    }
    console.log("Invalid input. Please enter a valid name in letters and spaces.");
  }
};

const inputForMemberHandicap = async (memberNumber) => {
  while (true) {
    const handicap = await askQuestion(
      `Enter the handicap rating for member ${memberNumber}: `,
    );
    if (!isNaN(handicap)) {
      return parseInt(handicap);
    }
    console.log("Invalid input. Please enter a valid number for handicap.");
  }
};

async function takeInput() {
  await inputForHole(1);
  await inputForHole(2);
  await inputForHole(3);
  await inputForHole(4);

  /**now take members data */
  console.log("Now, let's take the members data.");
  const member1 = await inputForMemberName(1);
  const handicap1 = await inputForMemberHandicap(1);
  const 
  members.set(1, { name: member1, handicap: parseInt(handicap1) });
  const member2 = await inputForMemberName(2);
  const handicap2 = await inputForMemberHandicap(2);
  members.set(2, { name: member2, handicap: parseInt(handicap2) });
  const member3 = await inputForMemberName(3);
  const handicap3 = await inputForMemberHandicap(3);
  members.set(3, { name: member3, handicap: parseInt(handicap3) });
}

const identifyPlayersWithLowerHandicap = async () => {

  while (true) {
  const specifiedvalue = await askQuestion(
    "Enter a value to compare with the handicap rating: ",
  );

  if (!isNaN(specifiedvalue)) {
    const parsedValue = parseInt(specifiedvalue);
    filterMembersByHandicap(parsedValue);
    return; // Exit the loop if valid input is received
  }

  console.log("Invalid input. Please enter a valid number.");
}
};

const filterMembersByHandicap = (specifiedValue) => {
  const filteredMembers = new Map(
    Array.from(members.entries()).filter(
      ([id, member]) => member.handicap < specifiedValue,
    ),
  );
  console.log("Players with a handicap lower than the specified value:");
  console.table(Object.fromEntries(filteredMembers));
};

const calculateTotalParforTheHoles = (holes) => {
  let totalPar = 0;
  for (const par of holes.values()) {
    totalPar += par;
  }
  console.log(`The total par for the course is: ${totalPar}`);
};

console.log("Welcome to the Golf Score Tracker!");

async function init() {
  await takeInput();
  console.log("Data entry complete. Here are the details:");
  console.log("Holes and their par values:");
  console.table(Object.fromEntries(holes));
  console.log("Members and their handicap ratings:");
  console.table(Object.fromEntries(members));
  console.log("Calculating the total par for the course....");
  calculateTotalParforTheHoles(holes);
  console.log("-------------------------------");
  await identifyPlayersWithLowerHandicap();
  console.log("Report complete. you may want to close the program now. CTRL+C to exit.");
}

init();
