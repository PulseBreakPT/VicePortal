import {Compass,Search,Bookmark,FileSearch,Shirt,Music2,Trophy,CheckCircle,Layers} from 'lucide-react';
const icons={search:Search,saved:Bookmark,coverage:FileSearch,fashion:Shirt,radio:Music2,trophy:Trophy,complete:CheckCircle,compare:Layers,default:Compass};
// Shared state treatment. Actions remain local to the feature that owns the state.
export function EditorialState({kind='default',title,description,children,compact=false,testId,className=''}) {
 const Icon=icons[kind]||Compass;
 return <section className={'editorial-state '+(compact?'editorial-state-compact ':'')+className} data-testid={testId} data-state-kind={kind}>
  <span className="editorial-state-icon" aria-hidden="true"><Icon size={compact?20:30}/></span>
  <div className="editorial-state-copy"><h2>{title}</h2>{description&&<p>{description}</p>}</div>
  {children&&<div className="editorial-state-actions">{children}</div>}
 </section>;
}
