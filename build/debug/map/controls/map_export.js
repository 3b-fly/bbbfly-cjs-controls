/*!
 * @author Jan Nejedly support@3b-fly.eu
 * @copyright Jan Nejedly
 * @version 2.0.1
 * @license see license in 'LICENSE' file
*/

var bbbfly = bbbfly || {};
bbbfly.map = bbbfly.map || {};
bbbfly.map.control = bbbfly.map.control || {};
bbbfly.map.control.export = {
  control_type: 'export'
};
bbbfly.map.control.export._close = function(){
  var ctrl = this.ParentControl.Owner.Owner;
  ctrl.SetVisible(false);
};
bbbfly.MapExport = function(def,ref,parent){
  def = def || {};

  ng_MergeDef(def,{
    Data: {
      ControlType: bbbfly.map.control.export.control_type
    },
    Controls: {
      TitlePanel: {
        Type: 'bbbfly.Panel',
        ParentReferences: false,
        Controls: {
          Title: {
            Type: 'bbbfly.Text',
            Data: { TextRes: 'bbbfly_map_control_export_title' }
          },
          Close: {
            Type: 'bbbfly.Button',
            Data: { AltRes: 'bbbfly_map_control_export_close' },
            Events: { OnClick: bbbfly.map.control.export._close }
          }
        }
      }
    }
  });

  return ngCreateControlAsType(def,'bbbfly.MapControl',ref,parent);
};
ngUserControls = ngUserControls || [];
ngUserControls['bbbfly_map_control_export'] = {
  OnInit: function(){
    ngRegisterControlType(
      'bbbfly.MapExport',bbbfly.MapExport
    );
  }
};
