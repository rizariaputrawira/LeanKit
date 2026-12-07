import { completeSimple, getCustomApi } from "@oh-my-pi/pi-ai";
import { registerGoldfish } from "./goldfish-review.mjs";

export default function goldfish(pi) {
  registerGoldfish(pi, completeSimple, (model) => !getCustomApi(model.api));
}
