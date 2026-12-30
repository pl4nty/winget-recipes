import { nextVersion } from '../../scripts/shards-lib/nextVersion';

const vocalizer = (language: string) =>
	nextVersion(`VisionAid.NuanceVocalizerVoicePack.${language}`, (version) => [
		`https://visoftware.blob.core.windows.net/voices/windows/v2/VisionAid%20${language.replace('.', '%20-%20')}%20Vocalizer%20Voice%20Pack%20${version}.msi`,
	]);

export default {
	'VisionAid.NuanceVocalizerVoicePack.Arabic': vocalizer('Arabic'),
	'VisionAid.NuanceVocalizerVoicePack.Catalan': vocalizer('Catalan'),
	'VisionAid.NuanceVocalizerVoicePack.Chinese': vocalizer('Chinese'),
	'VisionAid.NuanceVocalizerVoicePack.Czech': vocalizer('Czech'),
	'VisionAid.NuanceVocalizerVoicePack.Danish': vocalizer('Danish'),
	'VisionAid.NuanceVocalizerVoicePack.Dutch': vocalizer('Dutch'),
	'VisionAid.NuanceVocalizerVoicePack.English': vocalizer('English'),
	'VisionAid.NuanceVocalizerVoicePack.Finnish': vocalizer('Finnish'),
	'VisionAid.NuanceVocalizerVoicePack.French': vocalizer('French'),
	'VisionAid.NuanceVocalizerVoicePack.Gaelic': vocalizer('Gaelic'),
	'VisionAid.NuanceVocalizerVoicePack.German': vocalizer('German'),
	'VisionAid.NuanceVocalizerVoicePack.Greek': vocalizer('Greek'),
	'VisionAid.NuanceVocalizerVoicePack.Hindi': vocalizer('Hindi'),
	'VisionAid.NuanceVocalizerVoicePack.Hungarian': vocalizer('Hungarian'),
	'VisionAid.NuanceVocalizerVoicePack.Italian': vocalizer('Italian'),
	'VisionAid.NuanceVocalizerVoicePack.Japanese': vocalizer('Japanese'),
	'VisionAid.NuanceVocalizerVoicePack.Korean': vocalizer('Korean'),
	'VisionAid.NuanceVocalizerVoicePack.Norwegian': vocalizer('Norwegian'),
	'VisionAid.NuanceVocalizerVoicePack.Polish': vocalizer('Polish'),
	'VisionAid.NuanceVocalizerVoicePack.Portuguese': vocalizer('Portuguese'),
	'VisionAid.NuanceVocalizerVoicePack.Romanian': vocalizer('Romanian'),
	'VisionAid.NuanceVocalizerVoicePack.Russian': vocalizer('Russian'),
	'VisionAid.NuanceVocalizerVoicePack.Slovak': vocalizer('Slovak'),
	'VisionAid.NuanceVocalizerVoicePack.Spanish': vocalizer('Spanish'),
	'VisionAid.NuanceVocalizerVoicePack.Swedish': vocalizer('Swedish'),
	'VisionAid.NuanceVocalizerVoicePack.Thai': vocalizer('Thai'),
	'VisionAid.NuanceVocalizerVoicePack.Turkish': vocalizer('Turkish'),
};
