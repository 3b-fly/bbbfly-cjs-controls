/**
 * @file
 * @author Jan Nejedly [support@3b-fly.eu]
 * @copyright Jan Nejedly
 *
 * @inpackage mapbox
 */

/** @ignore */
var bbbfly = bbbfly || {};
/** @ignore */
bbbfly.map = bbbfly.map || {};
/** @ignore */
bbbfly.map.control = bbbfly.map.control || {};
/** @ignore */
bbbfly.map.control.export = {
  control_type: 'export'
};


/** @ignore */
bbbfly.map.control.export._close = function(){
  var ctrl = this.ParentControl.Owner.Owner;
  ctrl.SetVisible(false);
};

/**
 * @class
 * @type control
 * @extends bbbfly.MapControl
 *
 * @inpackage mapbox
 *
 * @param {bbbfly.MapExport.Definition} [def=undefined] - Descendant definition
 * @param {object} [ref=undefined] - Reference owner
 * @param {object} [parent=undefined] - Parent DIV element or it's ID
 *
 * @property {string} [ControlType=bbbfly.map.control.export.control_type]
 */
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

/** @ignore */
ngUserControls = ngUserControls || [];
ngUserControls['bbbfly_map_control_export'] = {
  OnInit: function(){
    ngRegisterControlType(
      'bbbfly.MapExport',bbbfly.MapExport
    );
  }
};

/**
 * @interface Definition
 * @memberOf bbbfly.MapExport
 * @extends bbbfly.MapControl.Definition
 *
 * @description MapExport control definition
 */
