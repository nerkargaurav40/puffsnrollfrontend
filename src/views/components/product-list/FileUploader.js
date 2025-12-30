// ** React Imports
import React, { useState, Fragment, useEffect } from "react";

// ** Reactstrap Imports
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Button,
  ListGroup,
  ListGroupItem,
} from "reactstrap";

// ** Third Party Imports
import { useDropzone } from "react-dropzone";
import { FileText, X, DownloadCloud, Eye } from "react-feather";
// ** Styles
import "@styles/react/libs/file-uploader/file-uploader.scss";

const FileUploaderSingle = (props) => {
  //** Props */
  const { fileSet, uploadedFile, error, clearErrors } = props;
  const [previousFile, setPreviousFile] = useState(null);
  // ** State
  const [files, setFiles] = useState([]);

  const { getRootProps, getInputProps } = useDropzone({
    multiple: false,
    onDrop: (acceptedFiles) => {
      setFiles([...acceptedFiles.map((file) => Object.assign(file))]);
      clearErrors("productImage");
      fileSet(
        "productImage",
        ...acceptedFiles.map((file) => Object.assign(file))
      );
    },
  });

  const renderFilePreview = (file) => {
    if (typeof file != "string" && file.type.startsWith("image")) {
      return (
        <img
          className="rounded"
          alt={file.name}
          src={URL.createObjectURL(file)}
          height="28"
          width="28"
        />
      );
    } else if (typeof file == "string") {
      return (
        <img
          className="rounded"
          alt={"uploade.img"}
          src={file}
          height="28"
          width="28"
        />
      );
    } else {
      return <FileText size="28" />;
    }
  };

  const handleRemoveFile = (file) => {
    setFiles([]);
    fileSet("productImage", null);
    console.log(previousFile);
  };

  const renderFileSize = (size) => {
    if (Math.round(size / 100) / 10 > 1000) {
      return `${(Math.round(size / 100) / 10000).toFixed(1)} mb`;
    } else {
      return `${(Math.round(size / 100) / 10).toFixed(1)} kb`;
    }
  };

  const fileList = files.map((file, index) => (
    <ListGroupItem
      key={`${file.name}-${index}`}
      className="d-flex align-items-center justify-content-between"
    >
      <div className="file-details d-flex align-items-center">
        <div className="file-preview me-1">{renderFilePreview(file)}</div>
        <div>
          <p className="file-name mb-0">{file.name}</p>
          <p className="file-size mb-0">{renderFileSize(file.size)}</p>
        </div>
      </div>
      <Button
        color="danger"
        outline
        size="sm"
        className="btn-icon"
        onClick={() => handleRemoveFile(file)}
      >
        <X size={14} />
      </Button>
    </ListGroupItem>
  ));

  const handleRemoveAllFiles = () => {
    setFiles([]);
  };
  useEffect(() => {
    if (uploadedFile) {
      setPreviousFile(uploadedFile);
    }
  }, []);
  return (
    <Card>
      <CardHeader>
        <CardTitle tag="h4">Product Image</CardTitle>
        {error ? <small className="text-danger">{error.message}</small> : null}
      </CardHeader>
      <CardBody>
        <div
          {...getRootProps({ className: "dropzone" })}
          style={{ minHeight: "150px" }}
        >
          <input {...getInputProps()} />
          <div className="d-flex align-items-center justify-content-center flex-column">
            <DownloadCloud size={64} />
            <h5>Drop Files here or click to upload</h5>
            <p className="text-secondary">
              Drop files here or click{" "}
              <a href="/" onClick={(e) => e.preventDefault()}>
                browse
              </a>{" "}
              thorough your machine
            </p>
          </div>
        </div>
        {files.length ? (
          <Fragment>
            <ListGroup className="my-2">{fileList}</ListGroup>
            {/* <div className="d-flex justify-content-end">
              <Button
                className="me-1"
                color="danger"
                outline
                onClick={handleRemoveAllFiles}
              >
                Remove All
              </Button>
              <Button color="primary">Upload Files</Button>
            </div> */}
          </Fragment>
        ) : null}
        {(typeof uploadedFile === "string" && uploadedFile.length > 0) ||
        (previousFile && uploadedFile == null) ? (
          <ListGroup className="my-2">
            <ListGroupItem className="d-flex align-items-center justify-content-between">
              <div className="file-details d-flex align-items-center">
                <div className="file-preview me-1">
                  {renderFilePreview(
                    uploadedFile ? uploadedFile : previousFile
                  )}
                </div>
                <div>
                  <p className="file-name mb-0">last uploaded</p>
                  {/* <p className="file-size mb-0">{renderFileSize(file.size)}</p> */}
                </div>
              </div>
              <Button
                color="secondary"
                outline
                size="sm"
                className="btn-icon"
                onClick={() =>
                  window.open(
                    uploadedFile ? uploadedFile : previousFile,
                    "_blank"
                  )
                }
              >
                <Eye size={14} />
              </Button>
            </ListGroupItem>
          </ListGroup>
        ) : null}
      </CardBody>
    </Card>
  );
};

export default FileUploaderSingle;
