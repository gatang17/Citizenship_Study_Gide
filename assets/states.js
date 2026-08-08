/* ==========================================================================
   states.js — Datos por estado: Gobernador, Senadores y Capital
   ==========================================================================
   IMPORTANTE / IMPORTANT:
   Estos nombres cambian con elecciones, renuncias o nombramientos.
   Última verificación: agosto de 2026 (ver README para fuentes).
   These names change with elections, resignations, or appointments.
   Last verified: August 2026 (see README for sources).

   Si algo cambió, edita este archivo — cada estado es un objeto simple.
   If something changed, edit this file — each state is a simple object.
   ========================================================================== */

const STATES = {
  "AL": { name: "Alabama", capital: "Montgomery", governor: "Kay Ivey", senators: ["Tommy Tuberville", "Katie Britt"] },
  "AK": { name: "Alaska", capital: "Juneau", governor: "Mike Dunleavy", senators: ["Lisa Murkowski", "Dan Sullivan"] },
  "AZ": { name: "Arizona", capital: "Phoenix", governor: "Katie Hobbs", senators: ["Mark Kelly", "Ruben Gallego"] },
  "AR": { name: "Arkansas", capital: "Little Rock", governor: "Sarah Huckabee Sanders", senators: ["John Boozman", "Tom Cotton"] },
  "CA": { name: "California", capital: "Sacramento", governor: "Gavin Newsom", senators: ["Alex Padilla", "Adam Schiff"] },
  "CO": { name: "Colorado", capital: "Denver", governor: "Jared Polis", senators: ["Michael Bennet", "John Hickenlooper"] },
  "CT": { name: "Connecticut", capital: "Hartford", governor: "Ned Lamont", senators: ["Richard Blumenthal", "Chris Murphy"] },
  "DE": { name: "Delaware", capital: "Dover", governor: "Matt Meyer", senators: ["Chris Coons", "Lisa Blunt Rochester"] },
  "FL": { name: "Florida", capital: "Tallahassee", governor: "Ron DeSantis", senators: ["Rick Scott", "Ashley Moody"] },
  "GA": { name: "Georgia", capital: "Atlanta", governor: "Brian Kemp", senators: ["Jon Ossoff", "Raphael Warnock"] },
  "HI": { name: "Hawaii", capital: "Honolulu", governor: "Josh Green", senators: ["Brian Schatz", "Mazie Hirono"] },
  "ID": { name: "Idaho", capital: "Boise", governor: "Brad Little", senators: ["Mike Crapo", "Jim Risch"] },
  "IL": { name: "Illinois", capital: "Springfield", governor: "JB Pritzker", senators: ["Dick Durbin", "Tammy Duckworth"] },
  "IN": { name: "Indiana", capital: "Indianapolis", governor: "Mike Braun", senators: ["Todd Young", "Jim Banks"] },
  "IA": { name: "Iowa", capital: "Des Moines", governor: "Kim Reynolds", senators: ["Chuck Grassley", "Joni Ernst"] },
  "KS": { name: "Kansas", capital: "Topeka", governor: "Laura Kelly", senators: ["Jerry Moran", "Roger Marshall"] },
  "KY": { name: "Kentucky", capital: "Frankfort", governor: "Andy Beshear", senators: ["Mitch McConnell", "Rand Paul"] },
  "LA": { name: "Louisiana", capital: "Baton Rouge", governor: "Jeff Landry", senators: ["Bill Cassidy", "John Kennedy"] },
  "ME": { name: "Maine", capital: "Augusta", governor: "Janet Mills", senators: ["Susan Collins", "Angus King"] },
  "MD": { name: "Maryland", capital: "Annapolis", governor: "Wes Moore", senators: ["Chris Van Hollen", "Angela Alsobrooks"] },
  "MA": { name: "Massachusetts", capital: "Boston", governor: "Maura Healey", senators: ["Elizabeth Warren", "Ed Markey"] },
  "MI": { name: "Michigan", capital: "Lansing", governor: "Gretchen Whitmer", senators: ["Gary Peters", "Elissa Slotkin"] },
  "MN": { name: "Minnesota", capital: "Saint Paul", governor: "Tim Walz", senators: ["Amy Klobuchar", "Tina Smith"] },
  "MS": { name: "Mississippi", capital: "Jackson", governor: "Tate Reeves", senators: ["Roger Wicker", "Cindy Hyde-Smith"] },
  "MO": { name: "Missouri", capital: "Jefferson City", governor: "Mike Kehoe", senators: ["Josh Hawley", "Eric Schmitt"] },
  "MT": { name: "Montana", capital: "Helena", governor: "Greg Gianforte", senators: ["Steve Daines", "Tim Sheehy"] },
  "NE": { name: "Nebraska", capital: "Lincoln", governor: "Jim Pillen", senators: ["Deb Fischer", "Pete Ricketts"] },
  "NV": { name: "Nevada", capital: "Carson City", governor: "Joe Lombardo", senators: ["Catherine Cortez Masto", "Jacky Rosen"] },
  "NH": { name: "New Hampshire", capital: "Concord", governor: "Kelly Ayotte", senators: ["Jeanne Shaheen", "Maggie Hassan"] },
  "NJ": { name: "New Jersey", capital: "Trenton", governor: "Mikie Sherrill", senators: ["Cory Booker", "Andy Kim"] },
  "NM": { name: "New Mexico", capital: "Santa Fe", governor: "Michelle Lujan Grisham", senators: ["Martin Heinrich", "Ben Ray Luján"] },
  "NY": { name: "New York", capital: "Albany", governor: "Kathy Hochul", senators: ["Chuck Schumer", "Kirsten Gillibrand"] },
  "NC": { name: "North Carolina", capital: "Raleigh", governor: "Josh Stein", senators: ["Thom Tillis", "Ted Budd"] },
  "ND": { name: "North Dakota", capital: "Bismarck", governor: "Kelly Armstrong", senators: ["John Hoeven", "Kevin Cramer"] },
  "OH": { name: "Ohio", capital: "Columbus", governor: "Mike DeWine", senators: ["Bernie Moreno", "Jon Husted"] },
  "OK": { name: "Oklahoma", capital: "Oklahoma City", governor: "Kevin Stitt", senators: ["James Lankford", "Alan Armstrong"] },
  "OR": { name: "Oregon", capital: "Salem", governor: "Tina Kotek", senators: ["Ron Wyden", "Jeff Merkley"] },
  "PA": { name: "Pennsylvania", capital: "Harrisburg", governor: "Josh Shapiro", senators: ["Dave McCormick", "John Fetterman"] },
  "RI": { name: "Rhode Island", capital: "Providence", governor: "Dan McKee", senators: ["Jack Reed", "Sheldon Whitehouse"] },
  "SC": { name: "South Carolina", capital: "Columbia", governor: "Henry McMaster", senators: ["Lindsey Graham", "Tim Scott"] },
  "SD": { name: "South Dakota", capital: "Pierre", governor: "Larry Rhoden", senators: ["John Thune", "Mike Rounds"] },
  "TN": { name: "Tennessee", capital: "Nashville", governor: "Bill Lee", senators: ["Marsha Blackburn", "Bill Hagerty"] },
  "TX": { name: "Texas", capital: "Austin", governor: "Greg Abbott", senators: ["John Cornyn", "Ted Cruz"] },
  "UT": { name: "Utah", capital: "Salt Lake City", governor: "Spencer Cox", senators: ["Mike Lee", "John Curtis"] },
  "VT": { name: "Vermont", capital: "Montpelier", governor: "Phil Scott", senators: ["Bernie Sanders", "Peter Welch"] },
  "VA": { name: "Virginia", capital: "Richmond", governor: "Abigail Spanberger", senators: ["Mark Warner", "Tim Kaine"] },
  "WA": { name: "Washington", capital: "Olympia", governor: "Bob Ferguson", senators: ["Patty Murray", "Maria Cantwell"] },
  "WV": { name: "West Virginia", capital: "Charleston", governor: "Patrick Morrisey", senators: ["Shelley Moore Capito", "Jim Justice"] },
  "WI": { name: "Wisconsin", capital: "Madison", governor: "Tony Evers", senators: ["Ron Johnson", "Tammy Baldwin"] },
  "WY": { name: "Wyoming", capital: "Cheyenne", governor: "Mark Gordon", senators: ["John Barrasso", "Cynthia Lummis"] },
  "DC": { name: "Washington, D.C.", capital: null, governor: null, senators: [],
    note: "Washington, D.C. no es un estado: no tiene Gobernador, no tiene Senadores con voto, y no tiene una 'capital' propia (D.C. ES la capital del país)." },
  "PR": { name: "Puerto Rico", capital: "San Juan", governor: "Jenniffer González-Colón", senators: [],
    note: "Puerto Rico es un territorio de EE. UU.: no elige Senadores de EE. UU. En su lugar tiene un Comisionado Residente en el Congreso." }
};

// Officials that don't depend on the state (national-level, change with elections/appointments)
const NATIONAL = {
  president: "Donald J. Trump",
  vp: "JD Vance",
  speaker: "Mike Johnson",
  chiefJustice: "John G. Roberts, Jr.",
  presidentParty: "Republican",
  lastVerified: "August 8, 2026"
};

if (typeof module !== "undefined") module.exports = { STATES, NATIONAL };
