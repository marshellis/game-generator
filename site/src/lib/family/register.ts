// Side-effect module: pulls every feature module's routes into the dispatcher.
import "./consent-routes";
import "./beta-routes";
import "./device";
import "./reset";
import "./made";
import "./play";
import "./learner-routes";
export {};
import "./billing";
import "./gifts";
import "./pass";
import "./saves";
import "./store";
import "../studio/routes";
import { playStatus, playTick } from "./play";
import { register } from "./router";
import { withGame } from "../game-state";
import { withPlays } from "../studio/plays";
register({ "GET play/status": withPlays(withGame(playStatus)), "POST play/tick": withPlays(withGame(playTick)) });   // the clock's answers also say whether the game may go on
