/*!
 * @author Jan Nejedly support@3b-fly.eu
 * @copyright Jan Nejedly
 * @version 2.0.1
 * @license see license in 'LICENSE' file
*/

var bbbfly=bbbfly||{};bbbfly.map=bbbfly.map||{};bbbfly.map.control=bbbfly.map.control||{};bbbfly.map.control.export={control_type:"export"};bbbfly.map.control.export._close=function(){this.ParentControl.Owner.Owner.SetVisible(!1)};bbbfly.map.control.export._export=function(){var a=this.ParentControl.ParentControl.Owner.Owner;if(Function.isFunction(a.DoExport)){var b=a.GetOptions();a.DoExport(b)}};
bbbfly.map.control.export._getOptions=function(){var a=this.Controls.List,b={};if(Array.isArray(a.Items))for(var d in a.Items){var c=a.Items[d];String.isString(c.ID)&&c.ID&&(b[c.ID]=!!c.Checked)}return b};
bbbfly.MapExport=function(a,b,d){a=a||{};ng_MergeDef(a,{Data:{ControlType:bbbfly.map.control.export.control_type},Controls:{TitlePanel:{Type:"bbbfly.Panel",ParentReferences:!1,Controls:{Title:{Type:"bbbfly.Text",Data:{TextRes:"bbbfly_map_control_export_title"}},Close:{Type:"bbbfly.Button",Data:{AltRes:"bbbfly_map_control_export_close"},Events:{OnClick:bbbfly.map.control.export._close}}}},List:{Type:"bbbfly.List"},ButtonsPanel:{Type:"bbbfly.Panel",ParentReferences:!1,Controls:{Buttons:{Type:"bbbfly.Panel",
Controls:{Export:{Type:"bbbfly.Button",Data:{TextRes:"bbbfly_map_control_export_export"},Events:{OnClick:bbbfly.map.control.export._export}}}}}}},Methods:{GetOptions:bbbfly.map.control.export._getOptions,DoExport:null}});return ngCreateControlAsType(a,"bbbfly.MapControl",b,d)};ngUserControls=ngUserControls||[];ngUserControls.bbbfly_map_control_export={OnInit:function(){ngRegisterControlType("bbbfly.MapExport",bbbfly.MapExport)}};
