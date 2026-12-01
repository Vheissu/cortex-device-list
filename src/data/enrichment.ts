type DeviceRecord = Record<string, any>;

const DEVICE_TYPE_LABELS: Record<string, string> = {
    amp: 'amplifier',
    cab: 'cabinet',
    capture: 'capture',
    compressor: 'compressor',
    delay: 'delay',
    drive: 'drive',
    effect: 'effect',
    eq: 'EQ',
    filter: 'filter',
    looper: 'looper',
    modulation: 'modulation',
    morph: 'morph',
    octaver: 'octaver',
    overdrive: 'overdrive',
    pitch: 'pitch',
    reverb: 'reverb',
    synth: 'synth',
    utility: 'utility',
    wah: 'wah',
    wow: 'wow',
};

function clean(value: string): string {
    return value
        .replace(/[®™]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function getDeviceTypeLabel(device: DeviceRecord): string {
    const rawType = device.deviceTypeLabel || DEVICE_TYPE_LABELS[device.deviceType] || device.deviceType || 'device';
    return String(rawType).toLowerCase();
}

interface Hardware {
    image: string;
    imageCaption: string;
    imageKind?: string;
    imageCredit?: string;
    imageSource?: string;
    imageLicense?: string;
    recommendation: string;
    productLink?: string;
    referenceLink?: string;
    asin?: string;
    amazonProduct?: string;
}

const pluginPages: Record<string, string> = {
    'Archetype: Cory Wong X': 'archetype-cory-wong',
    'Archetype: Gojira X': 'archetype-gojira',
    'Archetype: John Mayer X': 'archetype-john-mayer',
    'Archetype: Misha Mansoor X': 'archetype-misha-mansoor',
    'Archetype: Nolly X': 'archetype-nolly',
    'Archetype: Petrucci X': 'archetype-petrucci',
    'Archetype: Plini X': 'archetype-plini',
    'Archetype: Rabea X': 'archetype-rabea',
    'Archetype: Tim Henson X': 'archetype-tim-henson',
    'Fortin Nameless Suite X': 'fortin-nameless-suite',
    'Parallax X': 'parallax',
    'Soldano SLO-100 X': 'soldano-slo-100',
};

const playingNotes: Record<string, string> = {
    amp: 'Loop a phrase with both soft and hard picking. Bring up the gain until the harder notes break up, then set the output level with the rest of your preset playing.',
    cab: 'Keep the amp settings fixed while you audition cabinets. Match the volume of each one and listen to how the pick attack and low strings change.',
    compressor: 'Play your loudest chord, then pick a single quiet note. Add compression until both sit in the part and match the output level with the block bypassed.',
    delay: 'Put the delay after the amp for distinct repeats. Tap the song tempo and bring the mix up until the repeats fill the gaps between phrases.',
    eq: 'Loop the part and listen with the backing track. Sweep one band to find the frequency that sticks out, then make a small cut there.',
    filter: 'Try the filter before drive. Play the same phrase softly and hard while you dial in the sweep.',
    looper: 'Place the looper before the amp and record a riff. You can now change amps and cabs while the same performance plays back.',
    modulation: 'Try it on a sustained chord first. Keep the rate slow enough to hear a complete sweep, then check the setting against the tempo of the song.',
    morph: 'Try this on a single sustained note first. Bring it into a short fill or a held chord once you hear how it changes the attack and decay.',
    overdrive: 'For a tighter rhythm sound, put the pedal before a driven amp. Start with the drive low and raise the pedal output until the amp responds to your picking.',
    pitch: 'Place pitch effects early in the chain. Start with a clean single-note line and listen for how the shifted note follows bends and slides.',
    reverb: 'Set the decay while you play the actual part. For fast chord changes, shorten the tail until you can hear each new chord clearly.',
    synth: 'Start with a single-note bass or guitar line. Mute the strings between notes to give the synth a clear attack to follow.',
    wah: 'Place the wah before drive and hold a chord while you sweep the pedal. Find the part of the sweep that cuts through, then try it on a lead phrase.',
};

const blockNotes: Record<string, string> = {
    'Parametric-3': 'Sweep the middle band while a loop plays, then cut the frequency that makes the part sound boxy. Bypass the block to check the change.',
    'Low-High Cut': 'Play the lowest note in the part while raising the low cut. Stop before the note loses weight, then use the high cut to tame pick fizz.',
    'Graphic-9': 'For a solo lift, try a small boost in the middle bands after the amp. Check it against the backing track before adding output level.',
    'Room': 'Use a short room after the cab to give a dry close-miked preset some space. Bring the mix up until you can hear the room between muted chords.',
    'Hall': 'Try a hall for a sparse melody. Let the longest note decay into the next phrase and shorten the tail if it masks the attack.',
    'Plate': 'Add a plate after a lead amp and try it on bent notes. A little pre-delay helps the pick attack stand clear of the reverb.',
    'Shimmer': 'Feed it a held chord and bring up the wet signal slowly. Leave space between chord changes for the pitched tail.',
    'Cave': 'Try a single note with a long rest. Set the decay from the length of the gap before playing the full phrase.',
    'Digital Delay': 'Set a dotted-eighth repeat and play straight eighth notes to hear the two rhythms interlock. Start with the feedback low.',
    'Tape Delay': 'Try a few repeats after a bright clean amp. Keep the first echo audible and let the darker repeats sit behind the dry note.',
    'Dual Delay': 'Start with a quarter-note on one delay and a dotted eighth on the other. Add feedback after you can hear the rhythm of both taps.',
    'Simple Ping Pong Delay': 'Monitor in stereo to hear the repeats alternate. Check the preset in mono if the venue takes a single output.',
    'Harmonic Tremolo': 'Try slow pulses on sustained chords. Match the rate to the song, then raise depth until the movement is clear.',
    'Rotary': 'Hold an organ-like chord through a clean amp and change the rotary speed. Listen to the transition before setting up a live switch.',
    'Vibrato': 'Try a slow rate with shallow depth on a single melody. Raise depth until the pitch movement is audible on the longer notes.',
    'Acoustic Amp': 'Try this with a piezo-equipped guitar or a clean neck pickup. Bring the low end up while strumming full chords and check for boom.',
    'Gain': 'Place Gain after your amp and cab for a solo volume lift. Before the amp it can push the input into more distortion.',
    'Volume': 'Put Volume before delay and reverb for swells that leave the tails ringing. At the end of the chain it turns down the whole preset.',
    'Transpose': 'Put Transpose first and set the interval to the tuning you need. Check open chords and low palm-muted notes before using the preset live.',
    'Freeze': 'Hold a chord, engage Freeze while it rings, then play a melody over the sustained sound.',
    'Glitch': 'Use a short phrase with rests so you can hear the repeats and interruptions. Assign the block to a footswitch for brief fills.',
    'Ring Modulator': 'Hold one note and sweep the modulation frequency slowly. Save the setting when the metallic overtones fit the key of the riff.',
    'Multivoicer': 'Start with a single melody and one harmony voice. Listen to the intervals over the chord changes before adding more voices.',
    'Doubler': 'Audition through both outputs, then sum to mono. Reduce the effect if the centre of the guitar sound thins out.',
    'Slapback Delay': 'For a short rockabilly echo, start around 90 ms with a single audible repeat. Set the mix while you play short, muted notes.',
    'Reverse Delay': 'Leave a gap after each phrase so the reversed repeat has room to swell.',
    'Pitch Correction': 'Play a slow melody with slides and vibrato while adjusting correction. Listen for the point where it starts pulling intentional bends into tune.',
    'Parallax': 'Keep the low band clean while you add grind higher up. Listen to the bass alongside the kick before raising the low-band level.',
};

function recommendation(device: DeviceRecord): string | undefined {
    if (device.real === 'IR Loader') {
        return device.name.startsWith('Dual')
            ? 'Load one cabinet impulse first. Add the second at a lower level and listen in mono as you blend them. If the low end drops out, check the relative timing.'
            : 'Place the loader after a direct amp model or capture and load a cabinet impulse. Compare IRs at the same level with a looped guitar part.';
    }

    const block = device.requiresPlugin ? device.real.split(' - ')[1] : '';
    const note = blockNotes[device.name] || blockNotes[block];
    if (note) return note;
    if (/gate|zuul/i.test(device.name)) return 'Mute the strings and raise the threshold just until the noise stops. Let a quiet note ring out to check that the gate leaves its sustain intact.';
    if (/blend/i.test(device.name)) return 'Audition the two paths separately and match their levels. Bring them together while listening for a loss of bass or a jump in volume.';
    if (/doubler/i.test(device.name)) return blockNotes.Doubler;
    if (/boost/i.test(device.name)) return 'Place the boost before the amp to push the input harder, or after the amp for a level lift. Compare the two at gig volume.';
    return playingNotes[device.deviceType];
}

function buildDescription(device: DeviceRecord, detail?: DeviceRecord): string {
    if (detail?.description) return detail.description;

    const name = clean(device.name);
    const model = clean(device.real || '');
    const type = getDeviceTypeLabel(device);
    if (device.requiresPlugin) {
        const [plugin, block] = model.split(' - ');
        return `${name} brings the ${block || type} from ${plugin} to Quad Cortex. It requires a licence for that plugin.`;
    }
    if (model === 'IR Loader') return `${name} loads cabinet impulse responses into a Quad Cortex preset.`;
    if (/^(a free |inspired by |based on )/i.test(model)) return `${name} is a Quad Cortex ${type} block. ${model}.`;
    if (device.deviceType === 'capture') return `${name} is a factory Quad Cortex capture of ${model}.`;
    const reference = model ? ` based on ${model}` : '';
    return `${name} is a Quad Cortex ${type} ${model ? 'model' : 'block'}${reference}.`;
}

function buildKeywords(device: DeviceRecord, detail?: DeviceRecord): string[] {
    const values = [
        device.name,
        device.real,
        device.deviceType,
        device.deviceTypeLabel,
        device.type,
        device.irAuthor,
        detail?.brand,
        detail?.model,
        ...(detail?.genres || []),
    ];

    return Array.from(new Set(values.filter(Boolean).map((value) => clean(String(value)))));
}

function amazonListing(hardware?: Hardware, detail?: DeviceRecord) {
    if (hardware?.asin) {
        return {
            amazonAffiliateLink: `https://www.amazon.com.au/dp/${hardware.asin}?tag=figurated-22`,
            amazonLabel: hardware.amazonProduct ? `${hardware.amazonProduct} on Amazon AU` : 'View on Amazon AU',
        };
    }
    const search: string | undefined = detail?.amazonAffiliateLink;
    if (search?.startsWith('https://www.amazon.com.au/s?')) {
        return { amazonAffiliateLink: search, amazonLabel: 'Search Amazon AU' };
    }
    return { amazonAffiliateLink: undefined, amazonLabel: undefined };
}

function buildMeta(device: DeviceRecord, detail?: DeviceRecord): DeviceRecord[] {
    if (detail?.meta?.length) {
        return detail.meta;
    }

    const meta = [
        device.real && { label: 'Based on', value: clean(device.real) },
        { label: 'Device type', value: getDeviceTypeLabel(device) },
        device.type && { label: 'Instrument', value: clean(device.type) },
        device.deviceTypeLabel && { label: 'Category', value: clean(device.deviceTypeLabel) },
        device.irAuthor && { label: 'IR author', value: clean(device.irAuthor) },
        device.requiresPlugin && { label: 'Plugin device', value: 'Requires a compatible Neural DSP plugin licence' },
        device.addedIn && { label: 'Added in CorOS', value: clean(device.addedIn) },
    ];

    return meta.filter(Boolean) as DeviceRecord[];
}

export function enrichDevices<T extends DeviceRecord>(devices: T[], details: DeviceRecord[], hardwareByModel: Record<string, Hardware>) {
    const detailMap = new Map(details.map((detail) => [detail.id, detail]));

    return devices.map((device) => {
        const detailId = device.detailsId || device.id;
        const detail = detailMap.get(detailId);
        const description = buildDescription(device, detail);
        const hardware = hardwareByModel[device.real];
        const legacyPhoto = detail?.images?.[0];
        const image = hardware?.image || device.image || (legacyPhoto && `large-images/${legacyPhoto.src}`);
        const seoImage = image && `images/${image}`;
        const imageCredit = hardware?.imageCredit || (image?.split('/').pop() === legacyPhoto?.src ? legacyPhoto?.copyright : undefined);
        const plugin = device.requiresPlugin && pluginPages[device.real.split(' - ')[0]];
        const productLink = hardware?.productLink || device.productLink || detail?.productLink || (plugin ? `https://neuraldsp.com/plugins/${plugin}` : undefined);

        return {
            ...device,
            brand: device.brand || detail?.brand,
            model: device.model || detail?.model,
            detailName: detail?.name || device.name,
            description,
            recommendation: hardware?.recommendation || recommendation(device),
            imageKind: image && (hardware?.imageKind || 'photo'),
            imageCaption: hardware?.imageCaption || device.real || device.name,
            imageSource: hardware?.imageSource,
            imageLicense: hardware?.imageLicense,
            imageCredit,
            images: image ? [{ src: image, copyright: imageCredit }] : [],
            image,
            productLink,
            referenceLink: hardware?.referenceLink !== productLink ? hardware?.referenceLink : undefined,
            ...amazonListing(hardware, detail),
            genres: device.genres || detail?.genres || [],
            meta: device.meta || buildMeta(device, detail),
            searchKeywords: buildKeywords(device, detail),
            seoTitle: `${clean(device.name || '')} | Quad Cortex ${getDeviceTypeLabel(device)}`,
            seoDescription: description.length > 158 ? `${description.slice(0, 155).trim()}...` : description,
            seoImage,
        };
    });
}
