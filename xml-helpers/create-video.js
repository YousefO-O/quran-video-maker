import { getTitleClips } from "../video-xml-controller.js";
import createTitleClip from "./create-title-clip.js";

function getEntries(titleClips) {
  const entries = titleClips.map(
    (clip, index) =>
      `<entry in="00:00:00.000" out="00:00:04.967" producer="producer${index + 1}"></entry>`,
  );
  return entries;
}

export async function createVideoXML() {
  const titleClips = getTitleClips();
  if (titleClips.length === 0) return;
  const UUID = crypto.randomUUID();
  const titleClipsXML = await Promise.all(
    titleClips.map(
      async (clip, index) =>
        await createTitleClip(clip.text, clip.font, clip.fontSize, index + 1),
    ),
  );
  const projectXML = `<?xml version='1.0' encoding='utf-8'?>
  <mlt LC_NUMERIC="C" producer="main_bin" version="7.43.0">
    ${titleClipsXML}
  <!-- Shouldn't be removed: -->
  <playlist id="playlist0">
    <property name="kdenlive:audio_track">1</property>
  </playlist>
  <playlist id="playlist1">
    <property name="kdenlive:audio_track">1</property>
  </playlist>

  <!-- Keep this tractor and its content -->

  <tractor id="tractor0" in="00:00:00.000">
    <property name="kdenlive:audio_track">1</property>
    <property name="kdenlive:trackheight">64</property>
    <property name="kdenlive:timeline_active">1</property>
    <property name="kdenlive:collapsed">0</property>
    <property name="kdenlive:thumbs_format"/>
    <property name="kdenlive:audio_rec"/>
    <track hide="video" producer="playlist0"/>
    <track hide="video" producer="playlist1"/>
    
  </tractor>
  <playlist id="playlist2">
    <property name="kdenlive:audio_track">1</property>
  </playlist>
  <playlist id="playlist3">
    <property name="kdenlive:audio_track">1</property>
  </playlist>
  <tractor id="tractor1" in="00:00:00.000">
    <property name="kdenlive:audio_track">1</property>
    <property name="kdenlive:trackheight">64</property>
    <property name="kdenlive:timeline_active">1</property>
    <property name="kdenlive:collapsed">0</property>
    <property name="kdenlive:thumbs_format"/>
    <property name="kdenlive:audio_rec"/>
    <track hide="video" producer="playlist2"/>
    <track hide="video" producer="playlist3"/>
  
  </tractor>
  <playlist id="playlist4">
  ${getEntries(titleClipsXML)}
  </playlist>
  <playlist id="playlist5"/>
  <tractor id="tractor2" in="00:00:00.000">
    <property name="kdenlive:trackheight">64</property>
    <property name="kdenlive:timeline_active">1</property>
    <property name="kdenlive:collapsed">0</property>
    <property name="kdenlive:thumbs_format"/>
    <property name="kdenlive:audio_rec"/>
    <track hide="audio" producer="playlist4"/>
    <track hide="audio" producer="playlist5"/>
  </tractor>
  <playlist id="playlist6"/>
  <playlist id="playlist7"/>
  <tractor id="tractor3" in="00:00:00.000">
    <property name="kdenlive:trackheight">64</property>
    <property name="kdenlive:timeline_active">1</property>
    <property name="kdenlive:collapsed">0</property>
    <property name="kdenlive:thumbs_format"/>
    <property name="kdenlive:audio_rec"/>
    <track hide="audio" producer="playlist6"/>
    <track hide="audio" producer="playlist7"/>
  </tractor>
  <!-- This tractor is needed -->
  <tractor id="tractor4" in="00:00:00.000">
  
    <property name="kdenlive:uuid">{${UUID}}</property>

    <property name="kdenlive:sequenceproperties.documentuuid">{${UUID}}</property>
    <property name="kdenlive:sequenceproperties.tracks">4</property>
    <property name="kdenlive:sequenceproperties.tracksCount">4</property>

    <!-- these 4 tracks represent the timeline. 1st two are audio tracks. 2nd two are video tracks -->
    <track producer="tractor0"/>
    <track producer="tractor1"/>
    <track producer="tractor2"/>
    <track producer="tractor3"/>
    
  </tractor>
  <playlist id="main_bin">
    <property name="kdenlive:docproperties.audioChannels">2</property>

    <!-- Removing this will result in the file not opening and being corrupted: -->
    <property name="kdenlive:docproperties.profile">vertical_hd_30</property>
    
  <!-- Seems like it is needed but I hope I can just ignore warnings about "data loss" -->

    <property name="kdenlive:docproperties.sessionid">{9349b691-1074-4323-b8e7-443d21c31189}</property>
    
    <!-- Can't remove these two -->

    <property name="kdenlive:docproperties.uuid">{${UUID}}</property>

    <property name="kdenlive:docproperties.version">1.1</property>

    <!-- Removing this will return: "Couldn't recover corrupted file and create a new project" -->
    <property name="xml_retain">1</property>
    ${getEntries(titleClipsXML)}

  <!-- Removing this will also cause the file not to load and create a blank new project. -->
    <entry in="00:00:00.000" out="00:00:00.000" producer="tractor4"/>

  </playlist>
  <tractor id="tractor5" in="00:00:00.000" out="00:00:00.000">
    <property name="kdenlive:projectTractor">1</property>
    <!-- Opening the project without this will just crash -->
    <track in="00:00:00.000" out="00:00:00.000" producer="tractor4"/>
  </tractor>
  </mlt>`;

  const file = new File([projectXML], "project.kdenlive", {
    type: "application/x-kdenlive",
  });
  const downloadProjectAnchorTag = document.querySelector("#download-project");
  const url = URL.createObjectURL(file);
  downloadProjectAnchorTag.href = url;
  downloadProjectAnchorTag.download = file.name;
  downloadProjectAnchorTag.textContent = "Download .kdenlive file";
}
