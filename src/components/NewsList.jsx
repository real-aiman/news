export default function NewsList({news}) {
    return (
     <>
        {news.map(item => ( 
            <div key={item.id}>
<h3>{item.title}</h3>
<div>{item.feed}</div>
 </div>
        ) )}
     </>
    );
}