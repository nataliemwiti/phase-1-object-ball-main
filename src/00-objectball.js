function gameObject() {
    return {
        home: {
            teamName: "Brooklyn Nets",
            colors: ["Black", "White"],
            players: {
                "Alan Anderson": { number: 0, shoe: 16, points: 22, rebounds: 12, assists: 12, steals: 3, blocks: 1, slamDunks: 1 },
                "Reggie Evans": { number: 30, shoe: 14, points: 12, rebounds: 12, assists: 12, steals: 12, blocks: 12, slamDunks: 7 },
                "Brook Lopez": { number: 11, shoe: 17, points: 17, rebounds: 19, assists: 10, steals: 3, blocks: 1, slamDunks: 15 },
                "Mason Plumlee": { number: 1, shoe: 19, points: 26, rebounds: 12, assists: 6, steals: 3, blocks: 8, slamDunks: 5 },
                "Jason Terry": { number: 31, shoe: 15, points: 19, rebounds: 2, assists: 2, steals: 4, blocks: 11, slamDunks: 1 }
            }
        },
        away: {
            teamName: "Charlotte Hornets",
            colors: ["Turquoise", "Purple"],
            players: {
                "Jeff Adrien": { number: 4, shoe: 18, points: 10, rebounds: 1, assists: 1, steals: 2, blocks: 7, slamDunks: 2 },
                "Bismak Biyombo": { number: 0, shoe: 16, points: 12, rebounds: 4, assists: 7, steals: 7, blocks: 15, slamDunks: 10 },
                "DeSagna Diop": { number: 2, shoe: 14, points: 24, rebounds: 12, assists: 12, steals: 4, blocks: 5, slamDunks: 5 },
                "Ben Gordon": { number: 8, shoe: 15, points: 33, rebounds: 3, assists: 2, steals: 1, blocks: 1, slamDunks: 0 },
                "Brendan Haywood": { number: 33, shoe: 15, points: 6, rebounds: 12, assists: 12, steals: 22, blocks: 5, slamDunks: 12 }
            }
        }
    };
}
console.log(gameObject());

function numPointsScored(playerName) {
  let game = gameObject;

  for (let teamKey in game) {
    let team = game[teamKey];
    let players = team.players;

    if (players[playerName]) {
      return players[playerName].points;
    }
  }

  return 'player not found'; 
}
function shoeSize(playerName) {
  let game = gameObject();  

  for (let teamKey in game) {
    let players = game[teamKey].players;

    if (players[playerName]) {
      return players[playerName].shoe;
    }
  }

  return "player not found";
}
function teamColors(teamName) {
  let game = gameObject;

  for (let teamKey in game) {
    let team = game[teamKey];
    if (team.teamName === teamName) {
      return team.colors;
    }
  }

  return "team not found";
}
function teamNames() {
  let game = gameObject(); 
  return [game.home.teamName, game.away.teamName];
}

function playerNumbers(teamName) {
  let game = gameObject(); 
  let numbers = [];

  for (let teamKey in game) {
    let team = game[teamKey];

    if (team.teamName === teamName) {
      let players = team.players;

      for (let playerName in players) {
        numbers.push(players[playerName].number);
      }
    }
  }

  return numbers;
}

function playerStats(playerName) {
  let game = gameObject(); 
  let teams = [game.home, game.away];

  for (let team of teams) {
    let players = team.players;

    if (players[playerName]) {
      return players[playerName];
    }
  }

  return "player not found";
}

function bigShoeRebounds() {
  let game = gameObject();  
  let teams = [game.home, game.away];  
  let largestShoe = 0;
  let reboundsForLargestShoe = 0;

  debugger; 

  for (let team of teams) {
    if (team && team.players) {
    let players = team.players;

    for (let playerName in players) {
      let player = players[playerName];

      if (player.shoe > largestShoe) {
          largestShoe = player.shoe;
          reboundsForLargestShoe = player.rebounds;
        }
      }
    }
  }

  return reboundsForLargestShoe;
}