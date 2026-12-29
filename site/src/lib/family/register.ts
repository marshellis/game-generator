// Side-effect module: pulls every feature module's routes into the dispatcher.
import "./consent-routes";
import "./device";
import "./reset";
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
register({ "GET play/status": withGame(playStatus), "POST play/tick": withGame(playTick) });   // the clock's answers also say whether the game may go on
