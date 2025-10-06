;; Voting contract for projects

(define-map projects
  { project-id: uint }
  { 
    name: (string-utf8 256),
    description: (string-utf8 1024),
    owner: principal,
    votes: uint
  }
)

;; Define the voting map to avoid duplicate votes
(define-map user-votes
  { voter: principal, project-id: uint }
  { voted: bool }
)

;; Contador de proyectos
(define-data-var project-count uint u0)

;; Function to create a new project
(define-public (create-project (name (string-utf8 256)) (description (string-utf8 1024)))
  (let
    (
      (project-id (var-get project-count))
      (new-count (+ project-id u1))
    )
    (begin
      (map-set projects
        { project-id: project-id }
        { 
          name: name,
          description: description,
          owner: tx-sender,
          votes: u0
        }
      )
      (var-set project-count new-count)
      (ok project-id)
    )
  )
)

;; Function to vote for a project
(define-public (vote-for-project (project-id uint))
  (let
    (
      (project (unwrap! (map-get? projects { project-id: project-id }) (err u1)))
      (user-vote-key { voter: tx-sender, project-id: project-id })
      (user-voted (default-to { voted: false } (map-get? user-votes user-vote-key)))
    )
    (begin
      (asserts! (not (get voted user-voted)) (err u2));; Voting contract for projects
;; Define the project map
      (map-set user-votes
        user-vote-key
        { voted: true }
      )
      (map-set projects
        { project-id: project-id }

        (merge project { votes: (+ (get votes project) u1) })
      )
      (ok true)
    )
  )
)

;; Function to get project details
(define-read-only (get-project (project-id uint))
  (map-get? projects { project-id: project-id })
)


;; Function to get the total number of projects
(define-read-only (get-project-count)
  (var-get project-count)
)