import { getTitleClipsLength } from "./video-xml-controller.js";

export default async function createTitleClip(text, font, fontSize) {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  console.log(data);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  const textSHA256 = new Uint8Array(buffer).toHex();
  console.log(textSHA256);
  const uniqueId = crypto.randomUUID();
  const controlUUID = crypto.randomUUID();
  const fileHash = crypto.randomUUID().replaceAll("-", "");

  const titleClip = document.createElement("span");
  titleClip.textContent = text;
  titleClip.style.fontFamily = font;
  titleClip.style.fontSize = `${fontSize}px`;
  // Add element to dom so that calculations work
  document.documentElement.appendChild(titleClip);
  const boundRect = titleClip.getBoundingClientRect();
  const titleClipWidth = Math.round(boundRect.width);
  const titleClipHeight = Math.round(boundRect.height);
  const canvasHeight = 1920;
  const canvasWidth = 1080;
  const positionX = Math.round(canvasWidth / 2 - titleClipWidth / 2);
  const positionY = Math.round(canvasHeight / 2 - titleClipHeight / 2);
  document.documentElement.removeChild(titleClip);

  return `
    <producer id="producer${getTitleClipsLength() + 1}" in="00:00:00.000" out="00:00:04.967">
        <property name="length">150</property>
        <property name="eof">continue</property>
        <property name="resource"/>
        <property name="meta.media.progressive">1</property>
        <property name="aspect_ratio">1</property>
        <property name="seekable">1</property>
        <property name="mlt_service">kdenlivetitle</property>
        <property name="kdenlive:duration">00:00:05:00</property>
        <property name="kdenlive:clipname">titleClip(${getTitleClipsLength() + 1})</property>
        <property name="xmldata">&lt;kdenlivetitle LC_NUMERIC="C" duration="150" height="1920" out="149" width="1080">
         &lt;item type="QGraphicsTextItem" z-index="0">
  &lt;position x="${positionX}" y="${positionY}">
   &lt;transform>1,0,0,0,1,0,0,0,1&lt;/transform>
  &lt;/position>
  &lt;content alignment="4"  font="${font}" font-color="255,255,255,255" font-italic="0" font-outline="0" font-outline-color="0,0,0,255" font-pixel-size="${fontSize}" font-underline="0" font-weight="400" letter-spacing="0" shadow="0;#64000000;3;3;3" tab-width="80" typewriter="0;2;1;0;0">${text}&lt;richtext format="qt-html-v1">&amp;lt;!DOCTYPE HTML PUBLIC '-//W3C//DTD HTML 4.0//EN' 'http://www.w3.org/TR/REC-html40/strict.dtd'>
&amp;lt;html>&amp;lt;head>&amp;lt;meta content="1" name="qrichtext"/>&amp;lt;meta charset="utf-8"/>&amp;lt;style type="text/css">
p, li { white-space: pre-wrap; }
hr { height: 1px; border-width: 0; }
li.unchecked::marker { content: "\\2610"; }
li.checked::marker { content: "\\2612"; }
&amp;lt;/style>&amp;lt;/head>&amp;lt;body style=" font-family:'${font}'; font-size:${fontSize}px; font-weight:400; font-style:normal;">
&amp;lt;table style="-qt-table-type: root; margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px;">
&amp;lt;tr>
&amp;lt;td style="border: none;">
&amp;lt;p style=" margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;">&amp;lt;span style=" color:#ffffff; -qt-stroke-color:#000000; -qt-stroke-width:1px; -qt-stroke-linecap:squarecap; -qt-stroke-linejoin:beveljoin;">${text}&amp;lt;/span>&amp;lt;/p>&amp;lt;/td>&amp;lt;/tr>&amp;lt;/table>&amp;lt;/body>&amp;lt;/html>&lt;/richtext>
   &lt;richtext-spacing characters="${text.length}" text-sha256="${textSHA256}" units="utf16" version="1">
    &lt;run length="${text.length}" start="0" type="0" value="0"/>
   &lt;/richtext-spacing>
   &lt;richtext-gradients characters="${text.length}" text-sha256="${textSHA256}" units="utf16" version="1"/>
  &lt;/content>
 &lt;/item>
 &lt;startviewport rect="0,0,1080,1920"/>
 &lt;endviewport rect="0,0,1080,1920"/>
 &lt;background color="0,0,0,0"/>
&lt;/kdenlivetitle>
        </property>
        <property name="xml">was here</property>
        <property name="kdenlive:control_uuid">{${controlUUID}}</property>
        <property name="kdenlive:clip_type">2</property>
        <property name="kdenlive:uniqueId">{${uniqueId}}</property>
        <property name="force_reload">1</property>
        <property name="kdenlive:file_hash">${fileHash}</property>
        <property name="meta.media.width">1080</property>
        <property name="meta.media.height">1920</property>
    </producer>`;
}
