"use strict";
// Each pair contains a notebook prompt and the reasoning for its answer.
const questions = [
  ["Continue the pattern. 3, 7, 15, 31, ___", "63. Double the previous number and add one."],
  ["Continue the letter pattern. B, E, I, N, ___", "T. The jumps are 3, 4, 5 and then 6 letters."],
  ["Which number is not a perfect square? 16, 25, 36, 48, 64", "48. It lies between 6 squared and 7 squared."],
  ["In a code, each letter moves one place forward. If CAT becomes DBU, what does PEN become?", "QFO. The three shifts are P to Q, E to F and N to O."],
  ["All owls are birds. Some birds migrate. Must some owls migrate?", "No. The migrating birds could all belong to other species."],
  ["Face north. Turn right, turn right again, then turn left. Which way are you facing?", "East. You face east, then south, then east."],
  ["Walk 6 m east, 8 m north and 6 m west. How far and in which direction are you from the start?", "8 m north. The east and west movements cancel."],
  ["Mira is 8th from the front and 12th from the back of a queue. How many people are there?", "19. Add 8 and 12, then subtract one because Mira was counted twice."],
  ["Arun is faster than Bala. Chitra is faster than Arun. Devi is slower than Bala. Who is second fastest?", "Arun. The order from fastest to slowest is Chitra, Arun, Bala, Devi."],
  ["A clock shows 3 o’clock. What is the smaller angle between its hands?", "90 degrees. Three hour marks separate the hands, each worth 30 degrees."],
  ["Today is Saturday. What day will it be 17 days from today?", "Tuesday. Two full weeks leave three days to count."],
  ["Asha is Binu’s mother. Dev is Asha’s only brother. How is Dev related to Binu?", "He is Binu’s maternal uncle."],
  ["One of three boxes holds a key. Exactly one label is true. A says “Here”, B says “Not here”, C says “In A”. Where is the key?", "C. A and C make the same claim, so both must be false. B is true, ruling out B."],
  ["Five runners each shake hands once with every other runner. How many handshakes occur?", "10. Each of five people has four partners. Divide 20 by two to count each pair once."],
  ["A two-digit number has digits that add to 11. The tens digit is 3 greater than the units digit. Find it.", "74. The digits 7 and 4 add to 11 and differ by 3."],
  ["A cube is painted on all faces and cut into 27 equal cubes. How many small cubes have exactly two painted faces?", "12. Only the middle cube of each of the 12 edges has two painted faces."],
  ["In a race you pass the person in second place. What position do you now hold?", "Second. You take that runner’s place, with the leader still ahead."],
  ["If it rains, practice moves indoors. Practice was outdoors. Assuming the rule always holds, did it rain?", "No. Rain would have required indoor practice."],
  ["A bag holds 5 blue and 4 red tokens. Without looking, how many must you draw to guarantee two of the same colour?", "3. The first two may differ, but the third must match one of them."],
  ["Four books sit in a row. P is immediately left of Q. R is at the far right. S is not at the far left. Write the order from left to right.", "P, Q, S, R. Putting P and Q in slots 2 and 3 would force S to the far left."]
];
