import Text "mo:core/Text";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type Game = {
    id : Text;
    title : Text;
    description : Text;
    genre : Text;
    imageUrl : Text;
    playUrl : Text;
  };

  module Game {
    public func compare(game1 : Game, game2 : Game) : { #less; #equal; #greater } {
      Text.compare(game1.title, game2.title);
    };
  };

  let games = Map.fromIter<Text, Game>(
    ["candyCrush", "fortnite", "tetris", "marioKart", "minecraft", "valorant", "overwatch", "wordle"].values().zip(
      [
        {
          id = "candyCrush";
          title = "Candy Crush";
          description = "A popular match-three puzzle game where players swap candies to make matches of three or more. Includes various levels and challenges.";
          genre = "Puzzle";
          imageUrl = "https://example.com/candy-crush.jpg";
          playUrl = "https://www.king.com/game/candycrush";
        },
        {
          id = "fortnite";
          title = "Fortnite";
          description = "Battle royale game where players fight to be the last one standing. Features building mechanics, unique cosmetics, and regular updates.";
          genre = "Action/Battle Royale";
          imageUrl = "https://example.com/fortnite.jpg";
          playUrl = "https://www.epicgames.com/fortnite/en-US/home";
        },
        {
          id = "tetris";
          title = "Tetris";
          description = "Classic tile-matching puzzle video game where players arrange falling blocks to clear lines and prevent the stack from reaching the top.";
          genre = "Puzzle";
          imageUrl = "https://example.com/tetris.jpg";
          playUrl = "https://tetris.com/play-tetris/";
        },
        {
          id = "marioKart";
          title = "Mario Kart Tour";
          description = "Mobile version of the classic racing game featuring Mario characters and iconic tracks. Includes solo and multiplayer modes.";
          genre = "Racing";
          imageUrl = "https://example.com/mario-kart.jpg";
          playUrl = "https://mario-kart-tour.com/";
        },
        {
          id = "minecraft";
          title = "Minecraft (Free Trial)";
          description = "Popular sandbox game where players build and explore virtual worlds made of blocks. Offers creative and survival modes.";
          genre = "Sandbox/Survival";
          imageUrl = "https://example.com/minecraft.jpg";
          playUrl = "https://www.minecraft.net/en-us/try-minecraft";
        },
        {
          id = "valorant";
          title = "Valorant";
          description = "5v5 character-based tactical shooter. Players select unique agents with different abilities and compete in matches.";
          genre = "Action/Shooter";
          imageUrl = "https://example.com/valorant.jpg";
          playUrl = "https://playvalorant.com/";
        },
        {
          id = "overwatch";
          title = "Overwatch 2";
          description = "Team-based multiplayer first-person shooter featuring various heroes, each with their own abilities and roles.";
          genre = "Action/Shooter";
          imageUrl = "https://example.com/overwatch.jpg";
          playUrl = "https://playoverwatch.com/";
        },
        {
          id = "wordle";
          title = "Wordle";
          description = "Online word puzzle game where players have six attempts to guess a five-letter word. Simple interface, engaging daily challenge.";
          genre = "Puzzle";
          imageUrl = "https://example.com/wordle.jpg";
          playUrl = "https://www.nytimes.com/games/wordle";
        },
      ].values(),
    ),
  );

  public query ({ caller }) func getAllGames() : async [Game] {
    games.values().toArray().sort();
  };

  public query ({ caller }) func getGame(id : Text) : async Game {
    switch (games.get(id)) {
      case (null) { Runtime.trap("Game does not exist") };
      case (?game) { game };
    };
  };
};
