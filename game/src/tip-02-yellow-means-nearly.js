// TURNCOAT SHEET — tip 2 of 8: the near miss.
//
// The yellow band is the cruellest teacher on the sheet. It means
// the strike was close — close enough to move the stone, close
// enough to feel like it should have turned, and not close enough
// to matter. Yellow is information, though: a yellow hit tells you
// exactly how much more weight the next throw needs, and it warns
// you that the stone you just promoted is now sitting deeper in the
// house, still enemy property, waiting for a proper green strike.
import { registerTip } from './registry-turncoat-data.js';

registerTip({
  order: 2,
  title: 'Yellow Means Nearly',
  text:
    'The yellow band is a near miss: hard enough to move the stone, ' +
    'too soft to turn it. Treat yellow as a measurement — it tells ' +
    'you how much weight to add next throw, before that promoted ' +
    'enemy stone starts counting against you.',
});
