// Puts the clinic together.
import {setWarp} from './lib.mjs';import * as P from './plan.mjs';import {shell} from './shell.mjs';import {street} from './street.mjs';import {rooms} from './rooms.mjs';
export const make=()=>{rooms();street();shell()};
