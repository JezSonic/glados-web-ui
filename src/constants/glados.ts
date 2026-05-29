import { Message } from "@/types/chat";

export const GLADOS_ASCII = `              .,-:;//;:=,
          . :H@@@MM@M#H/.,+%;,
       ,/X+ +M@@M@MM%=,-%HMMM@X/,
     -+@MM; $M@@MH+-,;XMMMM@MMMM@+-
    ;@M@@M- XM@X;. -+XXXXXHHH@M@M#@/.
  ,%MM@@MH ,@%=             .---=-=:=,.
  =@#@@@MX.,                -%HX$$%%%:;
 =-./@M@M$                   .;@MMMM@MM:
 X@/ -$MM/                    . +MM@@@M$
,@M@H: :@:                    . =X#@@@@-
,@@@MMX, .                    /H- ;@M@M=
.H@@@@M@+,                    %MM+..%#$.
 /MMMM@MMH/.                  XM@MH; =;
  /%+%$XHH@$=              , .H@@@@MX,
   .=--------.           -%H.,@@@@@MX,
   .%MM@@@HHHXX$$$%+- .:$MMX =M@@MM%.
     =XMMM@MM@MM#H;,-+HMM@M+ /MMMX=
       =%@M@M#@$-.=$@MM@@@M; %M%=
         ,:+$+-,/H#MMMMMMM@= =,
               =++%%%%+/:-.`;

export const INITIAL_VOICE_MESSAGES: Message[] = [
  { role: "glados", text: GLADOS_ASCII },
  { role: "glados", text: "Hello and welcome to the Aperture Science computer-aided enrichment center." },
  { role: "glados", text: "I am GLaDOS. I'm sure we're going to have a very productive relationship." }
];

export const INITIAL_CHAT_MESSAGES: Message[] = [
  { role: "glados", text: "[ SESSION_TYPE: TEMPORARY_VOLATILE_MEMORY ]\n[ WARNING: GLaDOS is currently optimizing your test results. Response times may be... suboptimal. Please remain in the relaxation vault. ]" }
];
