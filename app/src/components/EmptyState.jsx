import { useDispatch } from 'react-redux';
import { openUploadModal } from '../../app/reducer';

export default function EmptyState() {
  const dispatch = useDispatch();

  return (
    <div className="empty">
      <pre className="ascii">{`
+--------------------+
|                    |
|        .  .        |
|       .    .       |
|      .      .      |
|     .  EMPTY .     |
|    .  ARCHIVE .    |
|   .            .   |
|  .              .  |
|                    |
+--------------------+
`}</pre>
      <h2 className="display">nothing here yet — just paper and a margin.</h2>
      <p>start with one image, one quote, one fragment. the archive grows item by item. drop a file, paste a url, or import a folder.</p>
      <div className="actions">
        <button className="btn" onClick={() => dispatch(openUploadModal())}>+ ADD FIRST ITEM</button>
      </div>
      <div className="label">OR HIT ⌘N TO CREATE</div>
    </div>
  );
}
