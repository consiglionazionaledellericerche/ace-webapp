import {TreeViewConfig} from 'ng-treeview';

export class TreeViewConfigAce extends TreeViewConfig {

  countMessage = function(count) {
    return 'Presenti ' + count + ' entità organizzative alla data selezionata';
  };

  // // icons
  // expandFaIcon = 'plus';
  // reduceFaIcon = 'minus';
  // leafFaIcon = 'circle-thin';
  //
  // // buttons
  // expandBootstrapColor = 'primary';
  // expandBootstrapText = 'light';
  //
  // reduceBootstrapColor = 'primary';
  // reduceBootstrapText = 'light';
  //
  // // filter
  // filterPlaceholder = 'Search';
  //
  // // tree
  // iconBootstrapColor = 'primary';
  //
  // itemViewColor = 'secondary';
  // itemEditColor = 'secondary';
}
