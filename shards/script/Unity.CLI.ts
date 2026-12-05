import { defineShard } from "anthelion";
import { match } from "anthelion/helpers";

const cdn = "https://public-cdn.cloud.unity3d.com/hub/prod/cli";

// MSIX versions put the channel in the revision field:
// 1.0.0-beta.15 is packaged as 1.0.0.20015, stable 1.1.0 as 1.1.0.65535
export default defineShard(async () => {
  const { version: tag } = await fetch(`${cdn}/latest-beta.json`).then(
    (response) => response.json(),
  );
  const {
    groups: [base, beta],
  } = match(tag, /^(\d+\.\d+\.\d+)(?:-beta\.)?(\d*)$/);

  return {
    version: `${base}.${beta ? 20000 + Number(beta) : 65535}`,
    urls: () => [
      `${cdn}/${tag}/unity-windows-x64.msix`,
      `${cdn}/${tag}/unity-windows-arm64.msix`,
    ],
    releaseNotes: {
      source: "markdown",
      sourceUrl: `${cdn}/${tag}/CHANGELOG.md`,
      releaseNotesUrl: `${cdn}/${tag}/CHANGELOG.md`,
      cleanup: false,
    },
  };
});
