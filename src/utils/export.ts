import Konva from 'konva';

export const downloadFile = (uri: string, name: string) => {
  const link = document.createElement('a');
  link.download = name;
  link.href = uri;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToImage = (stage: Konva.Stage) => {
  const uri = stage.toDataURL({ pixelRatio: 2 });
  downloadFile(uri, 'design.png');
};

export const exportToJSON = (data: any) => {
  const uri = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data));
  downloadFile(uri, 'design.json');
};
