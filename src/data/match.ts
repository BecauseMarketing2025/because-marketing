// The lit-match clip (public/match/): a 3-second seamless loop, 24 fps, flame 28% across and 36% down the frame.
// MATCH_CURVE is the flame's brightness on each of its 72 frames (0 to 1), measured from the clip, so page
// lighting can flicker in step with the real flame.
export const MATCH_CURVE = [.46,.4,.5,.66,.91,1,.67,.35,.38,.53,.68,.8,.76,.61,.31,.44,.65,.8,.76,.47,.24,.3,.44,.59,.75,.56,.24,.22,.35,.48,.64,.57,.25,.16,.25,.41,.53,.57,.29,.16,.21,.38,.48,.48,.3,.08,.11,.2,.34,.43,.36,.09,.04,.11,.22,.34,.35,.2,0,0,.1,.23,.28,.28,.13,.03,.11,.26,.44,.68,.88,.74];
// Portrait clip for phones (match-portrait.*): 60 frames at 24 fps, flame 44% across and 37% down the frame.
export const MATCH_CURVE_PORTRAIT = [1,.62,.33,.41,.49,.67,.90,.58,.53,.43,.52,.77,.73,.50,.39,.47,.71,.76,.60,.56,.56,.53,.82,.73,.52,.45,.56,.87,.73,.48,.48,.62,.80,.62,.43,.37,.45,.55,.64,.51,.32,.23,.33,.59,.63,.34,.17,.18,.31,.36,.39,.25,0,.02,.01,.05,.11,.08,.32,.75];
