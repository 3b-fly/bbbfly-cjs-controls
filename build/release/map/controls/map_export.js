/*!
 * @author Jan Nejedly support@3b-fly.eu
 * @copyright Jan Nejedly
 * @version 2.0.1
 * @license see license in 'LICENSE' file
*/

var bbbfly=bbbfly||{};bbbfly.map=bbbfly.map||{};bbbfly.map.control=bbbfly.map.control||{};bbbfly.map.control.export={control_type:"export"};bbbfly.map.control.export._close=function(){this.ParentControl.Owner.Owner.SetVisible(!1)};
bbbfly.MapExport=function(a,b,c){a=a||{};ng_MergeDef(a,{Data:{ControlType:bbbfly.map.control.export.control_type},Controls:{TitlePanel:{Type:"bbbfly.Panel",ParentReferences:!1,Controls:{Title:{Type:"bbbfly.Text",Data:{TextRes:"bbbfly_map_control_export_title"}},Close:{Type:"bbbfly.Button",Data:{AltRes:"bbbfly_map_control_export_close"},Events:{OnClick:bbbfly.map.control.export._close}}}}}});return ngCreateControlAsType(a,"bbbfly.MapControl",b,c)};ngUserControls=ngUserControls||[];
ngUserControls.bbbfly_map_control_export={OnInit:function(){ngRegisterControlType("bbbfly.MapExport",bbbfly.MapExport)}};
