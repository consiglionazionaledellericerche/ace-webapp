import {TreeViewConfig} from 'ng-treeview';

export class TreeViewConfigAce extends TreeViewConfig {

  // icons
  expandFaIcon = 'plus';
  reduceFaIcon = 'minus';
  leafFaIcon = 'circle-thin';

  // buttons
  expandBootstrapColor = 'primary';
  expandBootstrapText = 'light';

  reduceBootstrapColor = 'primary';
  reduceBootstrapText = 'light';

  // filter
  filterPlaceholder = 'Search';

  // tree
  iconBootstrapColor = 'primary';

  itemViewColor = 'secondary';
  itemEditColor = 'secondary';
}
